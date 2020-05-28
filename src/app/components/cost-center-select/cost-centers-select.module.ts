import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CostCentersSelectComponent} from './cost-centers-select.component';
import {MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    CostCentersSelectComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  exports: [
    CostCentersSelectComponent
  ]
})
export class CostCentersSelectModule {
}
