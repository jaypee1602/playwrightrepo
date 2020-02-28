import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PayInfoUnitComponent} from './pay-info-unit.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {MatButtonModule, MatProgressSpinnerModule} from '@angular/material';
import {PaymentsModule} from '@app/features/settings/payments/payments.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';

@NgModule({
  declarations: [
    PayInfoUnitComponent
  ],
  imports: [
    CommonModule,
    InfoUnitGridModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    PaymentsModule,
    RefObjectSelectModule
  ],
  exports: [
    PayInfoUnitComponent
  ]
})
export class PayInfoUnitModule {
}
