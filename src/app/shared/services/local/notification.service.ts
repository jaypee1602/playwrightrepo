import { TranslateService } from '@ngx-translate/core';
import { Injectable, NgZone } from '@angular/core';
import {
  MatSnackBar,
  MatSnackBarRef,
  MatSnackBarConfig,
  MatSnackBarDismiss,
} from '@angular/material/snack-bar';

import { WidgetNotificationComponent } from '@app/shared/components/notifications/widget-notification/widget-notification.component';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { Observable, Subject } from 'rxjs';
import { LocalStoreService } from './local-store.service';
import { DoNotification } from "@app/shared/models";

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  widgetSnackBarRef: MatSnackBarRef<WidgetNotificationComponent>;

  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  private notificationsSource = new Subject<DoNotification>();

  notifications$ = this.notificationsSource.asObservable();

  constructor(
    public snackBar: MatSnackBar,
    private zone: NgZone,
    private translateService: TranslateService,
    private storeService: LocalStoreService,
  ) {}

  doNotification(notification: DoNotification) {
    this.notificationsSource.next(notification);
      setTimeout(() => {
        this.clearNotification();
      }, notification.duration || 3000);
  }

  clearNotification() {
    this.notificationsSource.next(null);
  }

  open(
    message: string,
    action = this.translateService.instant('notifications.success'),
    panelClass = 'snackbar-success',
    duration = 3000,
  ): void {
    this.zone.run(() => {
      this.snackBar.open(this.translateService.instant(message), action, {
        duration,
        panelClass,
      });
    });
  }

  info(message: string, panelClass = 'snackbar-warn', duration = 3000): void {
    this.zone.run(() => {
      this.snackBar.open(this.translateService.instant(message), null, {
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

  openRequestNotification(): MatSnackBarRef<RequestNotificationComponent> {
    const option: Partial<MatSnackBarConfig> = {
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      panelClass: ['bank-import-notification'],
    };
    return this.snackBar.openFromComponent(RequestNotificationComponent, option);
  }

  closeBankRequestNotification(removeFromLocalStorage = false): void {
    if (removeFromLocalStorage) {
      this.storeService.removePersisted('banksImporting');
    }

    this.snackBar.dismiss();
  }

  celebrate(
    message: string,
    action = this.translateService.instant('notifications.success'),
    panelClass = 'snackbar-success',
    duration = 3000,
  ): void {
    this.open(this.translateService.instant(message), action, panelClass, duration);
  }
}
