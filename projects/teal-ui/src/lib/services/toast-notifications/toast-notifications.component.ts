import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TealUIToastComponent, ToastNotificationsService } from '@teal-ui';

@UntilDestroy()
@Component({
    selector: 'tealui-toast-notifications',
    styleUrls: ['./toast-notifications.component.scss'],
    template: `
        <tealui-toast *ngFor="let toast of toasts$ | async" [message]="toast.message" [title]="toast.title" [type]="toast.type" (onClose)="toast.early" />
    `
})
export class ToastNotificationsComponent {

    constructor(private toastNotificationsService: ToastNotificationsService) { }

    toasts$ = this.toastNotificationsService.toasts$.pipe(untilDestroyed(this));

}