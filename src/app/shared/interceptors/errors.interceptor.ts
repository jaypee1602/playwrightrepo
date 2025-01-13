import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
  HttpEventType,
  HttpResponse,
} from '@angular/common/http';
import { catchError, take } from 'rxjs/operators';
import { Observable, tap, timer } from 'rxjs';
import { NotificationService } from '@app/shared/services/local';
import { HIDDEN_ERROR_MESSAGES, HIDDEN_WORD_ERROR_MESSAGES } from '@app/shared/constants';
import { TranslateService } from '@ngx-translate/core';

@Injectable()
export class ErrorsInterceptor implements HttpInterceptor {
  constructor(
    private notificationService: NotificationService,
    private translate: TranslateService,
  ) {}

  intercept<T>(req: HttpRequest<T>, next: HttpHandler): Observable<HttpEvent<HttpEventType>> {
    return next.handle(req).pipe(
      tap((data: HttpResponse<any>) => {
        if (data?.body?.errors) {
          const mes = data?.body?.errors;
          const snackTimer = timer(0, 3000).pipe(take(mes.length));

          const sub = snackTimer.subscribe((i) => {
            this.notificationService.open('views.notifications.error', mes[i]?.message, 'snackbar-fail');
            if (i === mes[i].length) {
              sub.unsubscribe();
            }
          });
        }
      }),
      catchError((err) => {
        if (
          err instanceof HttpErrorResponse &&
          err.status !== 418 &&
          err.error &&
          err.error.message &&
          !HIDDEN_ERROR_MESSAGES.includes(err.error.message) &&
          !HIDDEN_WORD_ERROR_MESSAGES.some((word) => err.error.message.includes(word))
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
