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
import { TranslateService } from '@ngx-translate/core';

@Injectable()
export class ErrorsInterceptor implements HttpInterceptor {
  constructor(
    private notificationService: NotificationService,
    private translate: TranslateService,
  ) {}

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
              err?.error?.message || err.message || err,
              this.translate.instant('notifications.fail'),
              'snackbar-fail',
            );
          } catch (e) {
            this.notificationService.open(
              'views.notifications.error',
              this.translate.instant('notifications.fail'),
              'snackbar-fail',
            );
          }
        }
        throw err;
      }),
    );
  }
}
