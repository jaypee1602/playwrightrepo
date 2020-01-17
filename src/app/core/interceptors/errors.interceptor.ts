import {Injectable} from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import {catchError} from 'rxjs/operators';
import {Observable, of} from 'rxjs';
import {NotificationService} from '@app/core/services';


@Injectable()
export class ErrorsInterceptor implements HttpInterceptor {
  constructor(private notificationService: NotificationService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req)
      .pipe(
        catchError((err: any) => {
          if (err instanceof HttpErrorResponse && err.status !== 418) {
            try {
              this.notificationService.open(
                err.error && err.error.message || err.message, 'Fail', 'snackbar-fail'
              );
            } catch (e) {
              this.notificationService.open('An error occurred', 'Fail', 'snackbar-fail');
            }
          }
          throw err;
        })
      );
  }
}
