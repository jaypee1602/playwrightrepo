import {NgModule} from '@angular/core';
import {NotificationComponent} from './notification.component';
import {ButtonModule} from '@app/components/button/button.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    NotificationComponent
  ],
  entryComponents: [
    NotificationComponent
  ],
  imports: [
    SharedModule,
    ButtonModule
  ],
  exports: [
    NotificationComponent
  ]
})
export class NotificationModule {
}
