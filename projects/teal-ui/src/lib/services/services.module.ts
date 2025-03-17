import { NgModule } from '@angular/core';
import { ToastNotificationsModule } from './toast-notifications';

@NgModule({
    imports: [
        ToastNotificationsModule
    ],
    exports: [
        ToastNotificationsModule
    ],
})
export class TealUIServicesModule { }
