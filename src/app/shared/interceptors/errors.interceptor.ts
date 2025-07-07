import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
  HttpResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { ToastNotificationsService } from '@teal-ui';
import { faro } from '@grafana/faro-web-sdk';
import { ApolloQueryResult } from '@apollo/client/core';
import { GraphQLError } from 'graphql/error';

const HIDDEN_ERROR_MESSAGES: string[] = [];
const HIDDEN_WORD_ERROR_MESSAGES: string[] = [];

@Injectable({
  providedIn: 'root',
})
export class ErrorsInterceptor implements HttpInterceptor {
  constructor(
    private toastNotificationsService: ToastNotificationsService,
    private translateService: TranslateService,
  ) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      tap((event: HttpEvent<unknown>) => {
        if (event instanceof HttpResponse) {
          const body = event.body as ApolloQueryResult<unknown> | null;

          if (body?.errors) {
            for (const error of body.errors as readonly GraphQLError[]) {
              faro.api?.pushError(error as Error);
              this.handleGraphqlError(error);
            }
          }
        }
      }),
      catchError((error: unknown) => {
        faro.api?.pushError(error as Error);

        if (error instanceof HttpErrorResponse) {
          this.handleHttpError(error);
        } else {
          this.handleUnknownError();
        }
        return throwError(() => error);
      }),
    );
  }

  private handleHttpError(error: HttpErrorResponse): void {
    const title = this.translateService.instant('notifications.fail');
    const message = this.extractErrorMessage(error);

    if (this.shouldShowMessage(error)) {
      this.toastNotificationsService.addToast({
        type: 'error',
        title,
        message,
      });
    }
  }

  private handleGraphqlError(error: GraphQLError): void {
    const title = this.translateService.instant('notifications.fail');

    this.toastNotificationsService.addToast({
      type: 'error',
      title,
      message: error.message,
    });
  }

  private handleUnknownError(): void {
    const title = this.translateService.instant('notifications.fail');
    this.toastNotificationsService.addToast({
      type: 'error',
      title,
      message: 'An unexpected error occurred.',
    });
  }

  private extractErrorMessage(error: HttpErrorResponse): string {
    if (typeof error.error === 'string') {
      return error.error;
    } else if (error.error?.message) {
      return error.error.message;
    } else if (error.message) {
      return error.message;
    } else {
      return 'An error occurred while processing your request.';
    }
  }

  private shouldShowMessage(error: HttpErrorResponse): boolean {
    const message = error.error?.message;

    if (!message) {
      return true;
    }

    if (HIDDEN_ERROR_MESSAGES.includes(message)) {
      return false;
    }

    if (HIDDEN_WORD_ERROR_MESSAGES.some((word) => message.includes(word))) {
      return false;
    }

    return true;
  }
}
