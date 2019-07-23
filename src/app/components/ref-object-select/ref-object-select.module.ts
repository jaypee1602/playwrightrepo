import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RefObjectSelectComponent} from './ref-object-select.component';
import {RefObjectSelectContainer} from './ref-object-select.container';
import {MatSelectModule} from '@angular/material';

@NgModule({
  declarations: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ],
  imports: [
    CommonModule,
    MatSelectModule
  ],
  exports: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ]
})
export class RefObjectSelectModule { }
