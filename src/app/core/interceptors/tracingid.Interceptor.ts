import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable()
export class TracingIDInterceptor implements HttpInterceptor {
  // exclude keycloak url , keycloak don't allow uber-trace-id header
  private readonly excludePort = '28080';

  private readonly traceHeader = 'uber-trace-id';

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (request.url.includes(this.excludePort) && request.headers.has(this.traceHeader)) {
      // eslint-disable-next-line no-param-reassign
      request = request.clone({ headers: request.headers.delete(this.traceHeader) });
    }

    return next.handle(request);
  }
}
