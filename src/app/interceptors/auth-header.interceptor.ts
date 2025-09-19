import { HttpHandlerFn, HttpRequest } from "@angular/common/http";

export function authHeaderInterceptor(req: HttpRequest<any>, next: HttpHandlerFn) {

  const reqWithAuthHeaders = req.clone({
    headers: req.headers
      .append('AuthorityId', '4')
      .append('X-User-Agent', 'cloud.smartpa.asf.app')
      .append('Accept-Language', 'it')
  });

  return next(reqWithAuthHeaders);
}