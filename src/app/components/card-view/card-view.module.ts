import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CardViewComponent} from './card-view.component';
import {MatCardModule} from '@angular/material';
import {ButtonModule} from '@app/components/button/button.module';

@NgModule({
  declarations: [
    CardViewComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    ButtonModule
  ],
  exports: [
    CardViewComponent
  ]
})
export class CardViewModule {
}
