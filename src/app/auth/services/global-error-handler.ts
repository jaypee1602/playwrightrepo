import { ErrorHandler, Injectable } from '@angular/core';
import { faro } from '@grafana/faro-web-sdk';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown) {
    if (error instanceof Error) {
      // eslint-disable-next-line no-console
      console.error(error);
      faro.api?.pushError(error);
    }
  }
}
