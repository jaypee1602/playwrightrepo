import {NgModule} from '@angular/core';
import {PayInfoUnitComponent} from './pay-info-unit.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {PaymentsModule} from '@app/features/settings/payments/payments.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PayInfoUnitComponent
  ],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    PaymentsModule,
    RefObjectSelectModule
  ],
  exports: [
    PayInfoUnitComponent
  ]
})
export class PayInfoUnitModule {
}
