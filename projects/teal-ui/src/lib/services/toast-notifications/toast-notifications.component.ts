import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ToastNotificationsService } from './toast-notifications.service';
import { TealUIToastComponent } from '../../components/composite/toast-notification/toast-notification.component';
import { CommonModule } from '@angular/common';

@UntilDestroy()
@Component({
  selector: 'tealui-toast-notifications',
  styleUrls: ['./toast-notifications.component.scss'],
  standalone: true,
  imports: [TealUIToastComponent, CommonModule],
  template: `
    <tealui-toast
      *ngFor="let toast of toasts$ | async"
      [attr.role]="'alert'"
      [message]="toast.message"
      [title]="toast.title"
      [action]="toast.action"
      [type]="toast.type"
      (actionPressed)="toast.actionPressed.emit()"
      (onClose)="toast.early()"
    />
  `,
})
export class ToastNotificationsComponent {
  constructor(private toastNotificationsService: ToastNotificationsService) {}

  toasts$ = this.toastNotificationsService.toasts$.pipe(untilDestroyed(this));
}
