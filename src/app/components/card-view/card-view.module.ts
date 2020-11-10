import {NgModule} from '@angular/core';
import {CardViewComponent} from './card-view.component';
import {ButtonModule} from '@app/components/button/button.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    CardViewComponent
  ],
  imports: [
    SharedModule,
    ButtonModule
  ],
  exports: [
    CardViewComponent
  ]
})
export class CardViewModule {
}
