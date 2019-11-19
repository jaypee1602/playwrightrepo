import {Component, OnInit, Inject, OnDestroy} from '@angular/core';
import {MAT_SNACK_BAR_DATA, MatSnackBarRef} from '@angular/material';
import {interval, Observable, Subscription} from 'rxjs';

@Component({
  selector: 'do-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit, OnDestroy {

  duration: number;
  action: string;
  value = 0;
  timerSubscription: Subscription;

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: any,
    private snackBarRef: MatSnackBarRef<NotificationComponent>
  ) {
    this.action = data.action;
    this.duration = data.duration / 1000;

    const timer$ = interval(50);
    this.timerSubscription = timer$.subscribe(sec => {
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

  ngOnDestroy() {
    this.timerSubscription.unsubscribe();
  }

}
