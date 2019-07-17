import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardViewComponent } from './card-view.component';
import { MatCardModule } from '@angular/material';

@NgModule({
  declarations: [
    CardViewComponent
  ],
  imports: [
    CommonModule,
    MatCardModule
  ],
  exports: [
    CardViewComponent
  ]
})
export class CardViewModule { }
