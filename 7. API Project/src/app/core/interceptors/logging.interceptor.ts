import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

/**
 * Logs every outgoing HTTP request and its response time in the browser console.
 */
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startedAt = performance.now();

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const elapsedMs = Math.round(performance.now() - startedAt);
        console.log(`[HTTP] ${req.method} ${req.urlWithParams} -> ${event.status} (${elapsedMs}ms)`);
      }
    })
  );
};
