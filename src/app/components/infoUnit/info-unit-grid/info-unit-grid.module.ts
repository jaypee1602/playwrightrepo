import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitGridComponent} from './info-unit-grid.component';
import {MatInputModule, MatTableModule} from '@angular/material';

@NgModule({
  declarations: [
    InfoUnitGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule,
    MatInputModule
  ],
  exports: [
    InfoUnitGridComponent
  ]
})
export class InfoUnitGridModule {
}
