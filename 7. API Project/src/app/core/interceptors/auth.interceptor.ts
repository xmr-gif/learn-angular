import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const demoToken = 'demo-jwt-token-123';

  const clonedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${demoToken}`,
    },
  });

  return next(clonedReq);
};
