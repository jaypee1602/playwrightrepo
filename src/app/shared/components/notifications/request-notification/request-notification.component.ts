import { Component } from '@angular/core';
import { NotificationService } from '@app/shared/services/local';

@Component({
  selector: 'do-request-notification',
  templateUrl: './request-notification.component.html',
  styleUrls: ['./request-notification.component.scss'],
})
export class RequestNotificationComponent {
  constructor(private notificationService: NotificationService) {}

  closeNotification(): void {
    this.notificationService.closeBankRequestNotification(true);
  }
}
