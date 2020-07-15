import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PositionsGridComponent} from './positions-grid.component';
import {MatTableModule} from '@angular/material';

@NgModule({
  declarations: [
    PositionsGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule
  ],
  exports: [
    PositionsGridComponent
  ]
})
export class PositionsGridModule {
}
