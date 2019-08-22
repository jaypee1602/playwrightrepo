import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RefObjectSelectComponent} from './ref-object-select.component';
import {RefObjectSelectContainer} from './ref-object-select.container';
import {MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  exports: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ]
})
export class RefObjectSelectModule {
}
