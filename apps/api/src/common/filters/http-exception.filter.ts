import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

interface HttpResponseLike {
  status(code: number): { json(body: unknown): void };
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<HttpResponseLike>();

    const isHttp = exception instanceof HttpException;
    const status = isHttp ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    let code = 'INTERNAL_SERVER_ERROR';
    let message = 'An unexpected error occurred.';
    let details: unknown = null;

    if (isHttp) {
      const resBody = exception.getResponse();
      if (typeof resBody === 'string') {
        message = resBody;
        code = HttpStatus[status] ?? 'HTTP_ERROR';
      } else if (typeof resBody === 'object' && resBody !== null) {
        const body = resBody as Record<string, unknown>;
        code = typeof body.code === 'string' ? body.code : (HttpStatus[status] ?? 'HTTP_ERROR');
        if (Array.isArray(body.message)) {
          message = 'Validation failed.';
          details = body.message;
        } else if (typeof body.message === 'string') {
          message = body.message;
        }
      }
    }

    response.status(status).json({
      success: false,
      error: {
        code,
        message,
        details,
      },
    });
  }
}
