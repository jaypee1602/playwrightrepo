import { Inject, Injectable } from '@angular/core';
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

  private generateReredirectUrl(webFormUri: string, withParams?: boolean): string {
    const currentUrl = this.global.location.href;

    let finalUrl = '';

    if (withParams) {
      const redirectUrlWithParams = `redirectUrl=${currentUrl}${encodeURIComponent('?bankImport=succes')}`;
      const errorRedirectUrlWithParams = `errorRedirectUrl=${currentUrl}${encodeURIComponent(
        '?bankImport=fail',
      )}`;
      const abortRedirectUrlWithParams = `abortRedirectUrl=${currentUrl}${encodeURIComponent(
        '?bankImport=fail',
      )}`;
      const generatedUrlWithParams = `?${redirectUrlWithParams}&${errorRedirectUrlWithParams}&${abortRedirectUrlWithParams}`;
      finalUrl = `${webFormUri}${generatedUrlWithParams}`;
    } else {
      const generatedUrl = `?redirectUrl=${currentUrl}&errorRedirectUrl=${currentUrl}&abortRedirectUrl=${currentUrl}`;
      finalUrl = `${webFormUri}${generatedUrl}`;
    }

    console.log(1111111, 'final Url for redirect', finalUrl);

    return finalUrl;
  }
}
