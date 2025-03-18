import { Component, OnInit } from '@angular/core';
import { NotificationService } from '@app/shared/services/local';
import { DoNotification } from '@app/shared/models';
import { NgClass, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { animate, style, transition, trigger } from '@angular/animations';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'teal-notification',
  templateUrl: './do-notification.component.html',
  styleUrls: ['./do-notification.component.scss'],
  standalone: true,
  animations: [
    trigger('notificationFade', [
      transition('void => *', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s ease-out'),
      ]),
      transition('* => void', [
        animate('0.5s ease-in', style({ opacity: 0, transform: 'translateY(20px)' })),
      ]),
    ]),
  ],
  imports: [NgClass, NgIf, TranslateModule],
})

export class DoNotificationComponent implements OnInit {
  notification: DoNotification = null;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.notifications$
      .pipe(untilDestroyed(this))
      .subscribe((notification) => {
        this.notification = notification;
      });
  }

  clearNotification(): void {
    this.notificationService.clearNotification();
  }
}
