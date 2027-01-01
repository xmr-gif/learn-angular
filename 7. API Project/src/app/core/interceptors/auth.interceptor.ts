import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Attaches an Authorization header to outgoing requests.
 *
 * PRACTICE:
 * - Replace the demo token with a real token from an AuthService.
 * - Use `req.clone()` because HttpRequest instances are immutable.
 * - Skip public endpoints (e.g. `/login`) if needed.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const demoToken = 'demo-jwt-token-123';

  const clonedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${demoToken}`,
    },
  });

  return next(clonedReq);
};
