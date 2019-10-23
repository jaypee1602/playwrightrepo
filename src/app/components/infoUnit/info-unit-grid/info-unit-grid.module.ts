import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitGridComponent} from './info-unit-grid.component';
import {MatButtonModule, MatCheckboxModule, MatIconModule, MatInputModule, MatTableModule} from '@angular/material';

@NgModule({
  declarations: [
    InfoUnitGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule
  ],
  exports: [
    InfoUnitGridComponent
  ]
})
export class InfoUnitGridModule {
}
