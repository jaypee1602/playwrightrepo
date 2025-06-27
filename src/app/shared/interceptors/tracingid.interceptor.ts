import { HttpEvent, HttpEventType, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { v4 } from 'uuid';
import { environment } from '../../../environments/environment';


@Injectable()
export class TracingIDInterceptor implements HttpInterceptor {
  // exclude keycloak requests, keycloak doesn't allow uber-trace-id header
  private readonly keycloakRequestsChunk = environment.api().keycloakRequestChunk;

  private readonly uberTraceHeader = 'uber-trace-id';

  private readonly traceHeader = 'X-Request-ID';

  intercept<T>(request: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    // remove uber-trace-id header from keycloak requests
    if (request.url.includes(this.keycloakRequestsChunk) && request.headers.has(this.uberTraceHeader)) {
      request = request.clone({ headers: request.headers.delete(this.uberTraceHeader) });
    }

    // add tracing header to all requests except keycloak requests
    if (!request.headers.has(this.traceHeader) && !request.url.includes(this.keycloakRequestsChunk)) {
      const traceId = v4();
      request = request.clone({ headers: request.headers.set(this.traceHeader, traceId) });
    }

    return next.handle(request);
  }
}
