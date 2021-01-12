import {NgModule} from '@angular/core';
import {CardViewComponent} from './card-view.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    CardViewComponent
  ],
  imports: [
    SharedModule
  ],
  exports: [
    CardViewComponent
  ]
})
export class CardViewModule {
}
