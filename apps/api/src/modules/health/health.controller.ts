import { Controller, Get, HttpCode, HttpStatus, ServiceUnavailableException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DatabaseService } from '../../database/database.service.js';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly databaseService: DatabaseService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Check API and PostgreSQL readiness' })
  @ApiResponse({ status: 200, description: 'API and PostgreSQL are ready' })
  @ApiResponse({ status: 503, description: 'PostgreSQL is unreachable' })
  async check() {
    try {
      await this.databaseService.checkReadiness();
      return {
        status: 'ok',
        database: 'connected',
      };
    } catch {
      throw new ServiceUnavailableException({
        code: 'DATABASE_UNAVAILABLE',
        message: 'PostgreSQL database is not reachable.',
      });
    }
  }
}
