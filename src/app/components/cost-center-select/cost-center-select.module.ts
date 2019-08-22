import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CostCenterSelectComponent} from './cost-center-select.component';
import {CostCenterSelectContainer} from './cost-center-select.container';
import {MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    CostCenterSelectComponent,
    CostCenterSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  exports: [
    CostCenterSelectComponent,
    CostCenterSelectContainer
  ]
})
export class CostCenterSelectModule {
}
