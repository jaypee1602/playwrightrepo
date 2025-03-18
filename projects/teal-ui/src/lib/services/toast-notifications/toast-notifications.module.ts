import { NgModule } from '@angular/core';

import { TealUIToastComponent } from '../../components/composite/toast-notification/toast-notification.component';
import { TealUIButtonComponent } from '../../components/atomic/button/button.component';

import { ToastNotificationsService } from './toast-notifications.service';
import { ToastNotificationsComponent } from './toast-notifications.component';

@NgModule({
    imports: [
        TealUIButtonComponent,
        TealUIToastComponent,
    ],
    providers: [
        ToastNotificationsService
    ],
    declarations: [
        ToastNotificationsComponent
    ],
    exports: [
        ToastNotificationsComponent,
    ],
})
export class ToastNotificationsModule { }
