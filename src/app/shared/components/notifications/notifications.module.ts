import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RequestNotificationComponent} from './request-notification/request-notification.component';
import {WidgetNotificationComponent} from './widget-notification/widget-notification.component';
import {ButtonModule} from '@app/components/button/button.module';
import {MatProgressBarModule} from '@angular/material';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@NgModule({
  declarations: [WidgetNotificationComponent, RequestNotificationComponent],
  entryComponents: [WidgetNotificationComponent, RequestNotificationComponent],
  imports: [
    CommonModule,
    ButtonModule,
    MatProgressBarModule,
    MatProgressSpinnerModule
  ],
  exports: [WidgetNotificationComponent, RequestNotificationComponent]
})
export class NotificationsModule {
}
