import { Inject, Injectable } from '@angular/core';
import { BankImport } from '@app/shared/models';
import { WINDOW } from '@app/shared/services/local/window.service';

@Injectable({
  providedIn: 'root',
})
export class FinApiService {
  constructor(@Inject(WINDOW) private global: Window) {}

  public redirectToWebForm(webFormUri: string, withParams?: boolean): void {
    const redirectUrl = this.generateReredirectUrl(webFormUri, withParams);
    this.global.open(redirectUrl, '_self');
  }

  private generateRedirectUrlQueryParams(currentUrl: string, bankImportType: BankImport): string {
    return (currentUrl?.includes('?') ? '&' : '?') + 'bankImport=' + bankImportType; // eslint-disable-line
  }

  private generateReredirectUrl(webFormUri: string, withParams?: boolean): string {
    const currentUrl = this.global.location.href;

    let finalUrl = '';

    if (withParams) {
      const redirectUrlWithParams = `redirectUrl=${currentUrl}${encodeURIComponent(
        this.generateRedirectUrlQueryParams(currentUrl, BankImport.success),
      )}`;

      const errorRedirectUrlWithParams = `errorRedirectUrl=${currentUrl}${encodeURIComponent(
        this.generateRedirectUrlQueryParams(currentUrl, BankImport.fail),
      )}`;

      const abortRedirectUrlWithParams = `abortRedirectUrl=${currentUrl}${encodeURIComponent(
        this.generateRedirectUrlQueryParams(currentUrl, BankImport.fail),
      )}`;

      const generatedUrlWithParams = `?${redirectUrlWithParams}&${errorRedirectUrlWithParams}&${abortRedirectUrlWithParams}`;
      finalUrl = `${webFormUri}${generatedUrlWithParams}`;
    } else {
      const generatedUrl = `?redirectUrl=${currentUrl}&errorRedirectUrl=${currentUrl}&abortRedirectUrl=${currentUrl}`;
      finalUrl = `${webFormUri}${generatedUrl}`;
    }

    return finalUrl;
  }
}
