import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, retry, throwError } from 'rxjs';

/**
 * Centralized HTTP error handling + automatic retry for transient failures.
 *
 * PRACTICE:
 * - Try redirecting to `/login` on 401 Unauthorized.
 * - Show a toast/notification service on 500 Server Error.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    retry({ count: 1, delay: 300 }),
    catchError((error: HttpErrorResponse) => {
      const message =
        error.status === 0
          ? 'Network error: please check your internet connection.'
          : `HTTP ${error.status}: ${error.message}`;

      console.error('[HTTP Error]', message);
      return throwError(() => new Error(message));
    })
  );
};
