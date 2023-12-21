import { Inject, Injectable } from '@angular/core';
import { WINDOW } from '@app/shared/services/local/window.service';

@Injectable({
  providedIn: 'root',
})
export class FinApiService {
  constructor(@Inject(WINDOW) private global: Window) {}

  public redirectToWebForm(webFormUri: string, withParams?: boolean): void {
    const currentUrl = this.global.location.href;
    const redirectUrl = withParams
      ? `${webFormUri}?redirectUrl=${currentUrl}&
      bankImport=success&errorRedirectUrl=${currentUrl}&bankImport=fail&abortRedirectUrl=${currentUrl}&bankImport=fail`
      : `${webFormUri}?redirectUrl=${currentUrl}&errorRedirectUrl=${currentUrl}&abortRedirectUrl=${currentUrl}`;
    this.global.open(redirectUrl, '_self');
  }
}
