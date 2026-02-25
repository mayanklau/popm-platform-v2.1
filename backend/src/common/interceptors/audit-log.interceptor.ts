import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AuditLog');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, user, ip } = request;
    const now = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          this.logger.log(
            `[AUDIT] ${method} ${url} | User: ${user?.id || 'anonymous'} | IP: ${ip} | ${Date.now() - now}ms`,
          );
        },
        error: (err) => {
          this.logger.error(
            `[AUDIT-ERROR] ${method} ${url} | User: ${user?.id || 'anonymous'} | Error: ${err.message}`,
          );
        },
      }),
    );
  }
}
