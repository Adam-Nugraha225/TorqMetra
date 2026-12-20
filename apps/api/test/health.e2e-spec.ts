import 'reflect-metadata';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter.js';
import { ResponseEnvelopeInterceptor } from '../src/common/interceptors/response-envelope.interceptor.js';
import { validateEnv } from '../src/config/env.validation.js';

describe('TORQMETRA API Foundation (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.enableShutdownHooks();
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());
    app.useGlobalInterceptors(new ResponseEnvelopeInterceptor());
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('validates environment configuration with Zod', () => {
    expect(() => validateEnv({})).toThrowError(/Invalid environment configuration/);
    const valid = validateEnv({
      NODE_ENV: 'test',
      API_PORT: '3001',
      CORS_ORIGIN: 'http://localhost:3000',
      DATABASE_URL: 'postgresql://user:pass@127.0.0.1:5432/db',
    });
    expect(valid.API_PORT).toBe(3001);
  });

  it('GET /api/v1/health returns 200 OK with PostgreSQL readiness', async () => {
    const res = await request(app.getHttpServer()).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      data: {
        status: 'ok',
        database: 'connected',
      },
      meta: null,
    });
  });

  it('generates Swagger/OpenAPI document for TORQMETRA API', () => {
    const config = new DocumentBuilder()
      .setTitle('TORQMETRA API')
      .setDescription('Global Automotive Intelligence Platform — REST API v1')
      .setVersion('1.0.0')
      .build();
    const doc = SwaggerModule.createDocument(app, config);
    expect(doc.info.title).toBe('TORQMETRA API');
    expect(doc.paths['/api/v1/health']).toBeDefined();
  });
});
