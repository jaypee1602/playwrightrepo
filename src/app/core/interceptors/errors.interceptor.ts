import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { NotificationService } from '@app/core/services';
import { HIDDEN_ERROR_MESSAGES } from '@app/constants';

@Injectable()
export class ErrorsInterceptor implements HttpInterceptor {
  constructor(private notificationService: NotificationService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((err: any) => {
        if (
          err instanceof HttpErrorResponse &&
          err.status !== 418 &&
          err.error &&
          err.error.message &&
          !HIDDEN_ERROR_MESSAGES.includes(err.error.message)
        ) {
          try {
            this.notificationService.open(
              (err.error && err.error.message) || err.message,
              'Fail',
              'snackbar-fail',
            );
          } catch (e) {
            this.notificationService.open(
              'views.notifications.error',
              'Fail',
              'snackbar-fail',
            );
          }
        }
        throw err;
      }),
    );
  }
}
