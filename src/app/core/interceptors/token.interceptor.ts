import {Injectable} from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import {tap, map, switchMap, filter, first} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import * as fromAuth from '../store/auth';
import {Observable} from 'rxjs';
import {environment} from '../../../environments/environment';
import {selectToken} from '@app/core/store/auth/auth.selectors';
import {routesList} from '@app/constants';
import {Router} from '@angular/router';
import {StoreService} from '@app/core/services';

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
  ) {
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // attach token to all requests but requests to the auth token endpoint.
    // don't inject token into external requests or the token retrieval endpoint
    if (request.url.startsWith(environment.api.baseUrl)
      && !(request.method === 'POST' && request.url.includes(environment.api.tokensApi))) {
      return this.handleApiRequest(request, next);
    } else {
      return next.handle(request);
    }
  }

  /**
   * This method attaches the token to API endpoints except for
   * the "get token endpoint" itself.
   */
  handleApiRequest(request, next) {
    return this.store.pipe(
      select(selectToken),
      first(),
      filter(token => !!token),
      map(token => {
        return token
          ? request.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`
            }
          })
          : request;
      }),
      switchMap(requestNew => next.handle(requestNew)),
      tap(
        (event: HttpEvent<any>) => {
          if (event instanceof HttpResponse) {
            // do stuff with response
          }
        },
        (err: any) => {
          if (err instanceof HttpErrorResponse) {
            console.error(err);

            // FIXME: handle expired tokens?
            if (
              err.status === 401 ||
              (err.status === 403 && (err.error.message === 'Token expired' || err.error.message === 'No such token'))
            ) {
              this.storeService.remove();
              this.router.navigate([routesList.login]).then(() => window.location.reload());
              // TODO: refresh token
            } else {
              return next.handle(request);
            }
          }
        }
      )
    );
  }
}
