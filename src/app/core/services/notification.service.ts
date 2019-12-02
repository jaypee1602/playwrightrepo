import {Injectable, NgZone} from '@angular/core';
import {MatSnackBar, MatSnackBarRef} from '@angular/material';
import {NotificationComponent} from '@app/components/notification/notification.component';
import * as confetti from 'canvas-confetti';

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

  celebrate(message, action = 'Success', panelClass = 'snackbar-success', duration = 3000) {
    this.open(message, action, panelClass, duration);
    this.confeti();
  }

  confeti(settings = {
    y: 0.95,
    x: 0.5,
    particleCount: 200,
    spread: 120,
    count: 3
  }) {
    const { x, y , particleCount, spread, count } = settings;

    for (let i = count - 1; i >= 0; i--) {
      setTimeout(() => {
        confetti.create(void 0, { resize: true })({
          shapes: ['square'],
          particleCount,
          spread,
          origin: { y, x }
        });
      }, i * 1000);
    }
  }
}
