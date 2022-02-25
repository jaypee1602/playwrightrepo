import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpResponse,
  HttpErrorResponse,
  HttpEventType,
} from '@angular/common/http';
import { tap, map, switchMap, filter, first } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { StoreService } from '@app/core/services';
import { AuthService } from '@app/core/services/auth.service';
import { environment } from '../../../environments/environment';
import * as fromAuth from '../store/auth';

/**
 * This class implements an interceptor for API calls providing authorization. It
 * attaches a bearer token to all requests except for the calls to the token retrieval
 * endpoint itself.
 */
@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(
    public store: Store<fromAuth.AuthState>,
    private router: Router,
    private storeService: StoreService,
    private authService: AuthService,
  ) {}

  intercept<T>(request: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    // attach token to all requests but don't inject token into external requests or the token retrieval endpoint
    if (request.url.startsWith(environment.api().baseUrl)) {
      return this.handleApiRequest(request, next);
    }
    return next.handle(request);
  }

  /**
   * This method attaches the token to API endpoints except for
   * the "get token endpoint" itself.
   */
  handleApiRequest<T>(request: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    return this.store.pipe(
      map(() => this.authService.decodedAccessToken || this.storeService.retrieve()),
      first(),
      filter((token) => !!token),
      map((token) =>
        token
          ? request.clone({
              setHeaders: {
                Authorization: `Bearer ${token}`,
              },
            })
          : request,
      ),
      switchMap((requestNew) => next.handle(requestNew)),
      tap(
        (event: HttpEvent<HttpEventType>) => {
          if (event instanceof HttpResponse) {
            // do stuff with response
          }
        },
        // eslint-disable-next-line consistent-return
        (err) => {
          if (err instanceof HttpErrorResponse) {
            console.error(err);

            if (err.status === 401) {
              if (!this.authService.getRefreshToken()) {
                return this.authService.logout();
              }
            }
            return next.handle(request);
          }
        },
      ),
    );
  }
}
