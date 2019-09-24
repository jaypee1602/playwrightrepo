import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {RefObjectSelectComponent} from './ref-object-select.component';
import {RefObjectSelectContainer} from './ref-object-select.container';

@NgModule({
  declarations: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  exports: [
    RefObjectSelectContainer
  ]
})
export class RefObjectSelectModule {
}
