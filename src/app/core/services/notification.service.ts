import {Injectable, NgZone} from '@angular/core';
import {MatSnackBar, MatSnackBarRef} from '@angular/material';
import {NotificationComponent} from '@app/components/notification/notification.component';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  widgetSnackBarRef: MatSnackBarRef<any>;

  constructor(
    public snackBar: MatSnackBar,
    private zone: NgZone
  ) {
  }

  open(message, action = 'Success', panelClass = 'snackbar-success', duration = 3000) {
    this.zone.run(() => {
      this.snackBar.open(message, action, {duration, panelClass});
    });
  }

  openWidgetSnackBar(action, panelClass = 'action-snackbar', duration = 25000) {
    const data = {duration, action};
    this.zone.run(() => {
      this.widgetSnackBarRef = this.snackBar.openFromComponent(NotificationComponent, {panelClass, data});
    });
    return this.widgetSnackBarRef.afterDismissed();
  }
}
