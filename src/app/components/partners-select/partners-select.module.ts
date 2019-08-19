import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PartnersSelectComponent} from './partners-select.component';
import {PartnersSelectContainer} from '@app/components/partners-select/partners-select.container';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';

@NgModule({
  declarations: [
    PartnersSelectComponent,
    PartnersSelectContainer
  ],
  imports: [
    CommonModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  exports: [
    PartnersSelectComponent,
    PartnersSelectContainer
  ]
})
export class PartnersSelectModule {
}
