import {Component, OnInit, Inject} from '@angular/core';
import {MAT_SNACK_BAR_DATA, MatSnackBarRef} from '@angular/material/snack-bar';
import {interval, Subscription} from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-notification',
  templateUrl: './widget-notification.component.html',
  styleUrls: ['./widget-notification.component.scss'],
})
export class WidgetNotificationComponent implements OnInit {

  duration: number;
  action: string;
  value = 0;
  timerSubscription: Subscription;

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: any,
    private snackBarRef: MatSnackBarRef<WidgetNotificationComponent>
  ) {
    this.action = data.action;
    this.duration = data.duration / 1000;

    const timer$ = interval(50);
    this.timerSubscription = timer$
      .pipe(untilDestroyed(this))
      .subscribe(sec => {
        this.value = sec * 5 / this.duration;
        if (sec === this.duration * 20) {
          this.snackBarRef.dismiss();
          this.timerSubscription.unsubscribe();
        }
      });
  }

  ngOnInit() {
  }

  dismissWithAction() {
    this.snackBarRef.dismissWithAction();
    this.timerSubscription.unsubscribe();
  }

}
