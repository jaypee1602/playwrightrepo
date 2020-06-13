import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MonthSelectComponent} from './month-select.component';
import {MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [MonthSelectComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  exports: [
    MonthSelectComponent
  ]
})
export class MonthSelectModule {
}
