import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PayInfoUnitComponent} from './pay-info-unit.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {MatProgressSpinnerModule} from '@angular/material';

@NgModule({
  declarations: [
    PayInfoUnitComponent
  ],
  imports: [
    CommonModule,
    InfoUnitGridModule,
    MatProgressSpinnerModule
  ],
  exports: [
    PayInfoUnitComponent
  ]
})
export class PayInfoUnitModule {
}
