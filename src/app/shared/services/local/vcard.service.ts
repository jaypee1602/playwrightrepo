// vcard.service.ts
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ToastNotificationsService } from '@teal-ui';

@Injectable({
  providedIn: 'root',
})
export class VCardService {
  constructor(
    private toastNotificationsService: ToastNotificationsService,
    private translateService: TranslateService,
  ) {}

  public downloadVCard(email: string) {
    const vCardData =
      `BEGIN:VCARD\n` +
      `VERSION:3.0\n` +
      `N:${email};;;;\n` +
      `FN:${email}\n` +
      `EMAIL:${email}\n` +
      `END:VCARD`;

    const blob = new Blob([vCardData], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `${email}.vcf`;

    try {
      document.body.appendChild(link);
      link.click();
      this.toastNotificationsService.addToast({
        type: 'success',
        title: this.translateService.instant('views.emailUpload.successNotifications.downloaded'),
      });
    } catch (error) {
      this.toastNotificationsService.addToast({
        type: 'error',
        title: this.translateService.instant('views.emailUpload.errorMessages.vcardDownload'),
      });
    } finally {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }
}
