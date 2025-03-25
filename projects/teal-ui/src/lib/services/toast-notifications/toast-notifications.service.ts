import { Injectable } from '@angular/core';

import { TealUIToastComponent } from '../../components/composite/toast-notification/toast-notification.component';
import { AutoExpiringSubject } from '../../common/auto-expiring-subject';

export type ToastNotification = Pick<TealUIToastComponent, 'type' | 'message' | "title">
    & Partial<Pick<TealUIToastComponent, "action" | "icon" | "onAction">>;

@Injectable({
    providedIn: 'root',
})
export class ToastNotificationsService {

    private toasts = new AutoExpiringSubject<ToastNotification>();

    public addToast(toast: ToastNotification) {
        this.toasts.add(toast);
    }

    public get toasts$() {
        return this.toasts.getEntries();
    }

}
