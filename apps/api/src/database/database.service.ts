import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { sql } from 'drizzle-orm';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import type { EnvConfig } from '../config/env.validation.js';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool: Pool;
  public readonly db: NodePgDatabase;

  constructor(private readonly configService: ConfigService<EnvConfig, true>) {
    const connectionString = this.configService.get('DATABASE_URL', { infer: true });
    this.pool = new Pool({ connectionString });
    this.db = drizzle(this.pool);
  }

  async checkReadiness(): Promise<boolean> {
    await this.db.execute(sql`SELECT 1`);
    return true;
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
