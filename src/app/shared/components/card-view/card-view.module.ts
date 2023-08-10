import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { CardViewComponent } from './card-view.component';

@NgModule({
  declarations: [CardViewComponent],
  imports: [SharedModule],
  exports: [CardViewComponent],
})
export class CardViewModule {}
