import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {StatusSelectComponent} from './status-select.component';
import {MatSelectModule} from '@angular/material';

@NgModule({
  declarations: [StatusSelectComponent],
  imports: [
    CommonModule,
    MatSelectModule
  ],
  exports: [
    StatusSelectComponent
  ]
})
export class StatusSelectModule {
}
