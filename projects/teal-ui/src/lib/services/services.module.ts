import { NgModule } from '@angular/core';

// import { ToastNotificationsModule } from './toast-notifications/toast-notifications.module';

const services = [
    // ToastNotificationsModule
];

@NgModule({
    imports: [
        ...services,
    ],
    exports: [
        ...services,
    ],
})
export class TealUIServicesModule { }
