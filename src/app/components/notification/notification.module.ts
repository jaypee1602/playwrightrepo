import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NotificationComponent} from './notification.component';
import {MatProgressBarModule} from '@angular/material';
import {ButtonModule} from '@app/components/button/button.module';

@NgModule({
  declarations: [
    NotificationComponent
  ],
  entryComponents: [
    NotificationComponent
  ],
  imports: [
    CommonModule,
    MatProgressBarModule,
    ButtonModule
  ],
  exports: [
    NotificationComponent
  ]
})
export class NotificationModule {
}
