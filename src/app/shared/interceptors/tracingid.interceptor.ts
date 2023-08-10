import { HttpEvent, HttpEventType, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable()
export class TracingIDInterceptor implements HttpInterceptor {
  // exclude keycloak requests, keycloak doesn't allow uber-trace-id header
  private readonly keycloakRequestsChunk = 'auth/realms/master';

  private readonly traceHeader = 'uber-trace-id';

  intercept<T>(request: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    if (request.url.includes(this.keycloakRequestsChunk) && request.headers.has(this.traceHeader)) {
      // eslint-disable-next-line no-param-reassign
      request = request.clone({ headers: request.headers.delete(this.traceHeader) });
    }

    return next.handle(request);
  }
}
