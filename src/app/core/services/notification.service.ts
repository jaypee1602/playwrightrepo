import { TranslateService } from '@ngx-translate/core';
import { Injectable, NgZone } from '@angular/core';
import {
  MatSnackBar,
  MatSnackBarRef,
  MatSnackBarConfig,
  MatSnackBarDismiss,
} from '@angular/material/snack-bar';

import * as confetti from 'canvas-confetti';
import { WidgetNotificationComponent } from '@app/shared/components/notifications/widget-notification/widget-notification.component';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { Observable } from 'rxjs';
import { StoreService } from './store.service';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  widgetSnackBarRef: MatSnackBarRef<WidgetNotificationComponent>;
  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  constructor(
    public snackBar: MatSnackBar,
    private zone: NgZone,
    private translateService: TranslateService,
    private storeService: StoreService,
  ) {}

  open(message: string, action = 'Success', panelClass = 'snackbar-success', duration = 3000): void {
    this.zone.run(() => {
      this.snackBar.open(this.translateService.instant(message), action, {
        duration,
        panelClass,
      });
    });
  }

  openWidgetNotification(
    action: string,
    panelClass = 'action-snackbar',
    duration = 25000,
  ): Observable<MatSnackBarDismiss> {
    const data = { duration, action };
    this.zone.run(() => {
      this.widgetSnackBarRef = this.snackBar.openFromComponent(WidgetNotificationComponent, {
        panelClass,
        data,
      });
    });
    return this.widgetSnackBarRef.afterDismissed();
  }

  openRequestNotification(): MatSnackBarRef<MatSnackBarConfig | any> {
    const option: Partial<MatSnackBarConfig> = {
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      panelClass: ['bank-import-notification'],
    };
    return this.snackBar.openFromComponent(RequestNotificationComponent, option);
  }

  closeBankRequestNotification(removeFromLocalStorage: boolean = false): void {
    if (removeFromLocalStorage) {
      this.storeService.removePersisted('banksImporting');
    }

    this.snackBar.dismiss();
  }

  celebrate(message: string, action = 'Success', panelClass = 'snackbar-success', duration = 3000): void {
    this.open(this.translateService.instant(message), action, panelClass, duration);
    this.confeti();
  }

  confeti(
    settings = {
      y: 0.95,
      x: 0.5,
      particleCount: 200,
      spread: 120,
      count: 3,
    },
  ): void {
    const { x, y, particleCount, spread } = settings;
    let { count } = settings;

    while (count >= 0) {
      count -= 1;
      setTimeout(() => {
        confetti.create(0, { resize: true })({
          shapes: ['square'],
          particleCount,
          spread,
          origin: { y, x },
        });
      }, count * 1000);
    }
  }
}
