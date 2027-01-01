import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, retry, throwError } from 'rxjs';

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
