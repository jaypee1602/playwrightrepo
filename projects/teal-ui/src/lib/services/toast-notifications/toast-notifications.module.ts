import { NgModule } from '@angular/core';
import { ToastNotificationsService } from './toast-notifications.service';
import { ToastNotificationsComponent } from './toast-notifications.component';
import { TealUIButtonComponent } from '@teal-ui';

@NgModule({
    imports: [
        TealUIButtonComponent,
        ToastNotificationsService,
        ToastNotificationsComponent,
    ],
    exports: [
        ToastNotificationsService,
        ToastNotificationsComponent
    ],
    declarations: [
        ToastNotificationsService,
        ToastNotificationsComponent
    ],
    providers: [
        ToastNotificationsService
    ],
})
export class ToastNotificationsModule { }
