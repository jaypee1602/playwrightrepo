import { HttpEvent, HttpEventType, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable()
export class TracingIDInterceptor implements HttpInterceptor {
  // exclude keycloak requests, keycloak doesn't allow uber-trace-id header
  private readonly keycloakRequestsChunk = environment.api().keycloakRequestChunk;

  private readonly traceHeader = 'uber-trace-id';

  intercept<T>(request: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    if (request.url.includes(this.keycloakRequestsChunk) && request.headers.has(this.traceHeader)) {
      // eslint-disable-next-line no-param-reassign
      request = request.clone({ headers: request.headers.delete(this.traceHeader) });
    }

    return next.handle(request);
  }
}
