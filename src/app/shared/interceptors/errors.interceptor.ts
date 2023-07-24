import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
  HttpEventType,
} from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { NotificationService } from '@app/shared/services/local';
import { HIDDEN_ERROR_MESSAGES } from '@app/shared/constants';

@Injectable()
export class ErrorsInterceptor implements HttpInterceptor {
  constructor(private notificationService: NotificationService) {}

  intercept<T>(req: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    return next.handle(req).pipe(
      catchError((err) => {
        if (
          err instanceof HttpErrorResponse &&
          err.status !== 418 &&
          err.error &&
          err.error.message &&
          !HIDDEN_ERROR_MESSAGES.includes(err.error.message)
        ) {
          try {
            this.notificationService.open(
              (err.error && err.error.message) || err.message || err,
              'Fail',
              'snackbar-fail',
            );
          } catch (e) {
            this.notificationService.open('views.notifications.error', 'Fail', 'snackbar-fail');
          }
        }
        throw err;
      }),
    );
  }
}
