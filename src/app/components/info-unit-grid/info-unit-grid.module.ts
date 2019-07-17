import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoUnitGridComponent } from './info-unit-grid.component';
import { MatTableModule } from '@angular/material';

@NgModule({
  declarations: [
    InfoUnitGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule
  ],
  exports: [
    InfoUnitGridComponent
  ]
})
export class InfoUnitGridModule { }
