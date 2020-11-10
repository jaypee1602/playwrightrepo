import {NgModule} from '@angular/core';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {MatchingComponent} from './matching.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    MatchingComponent
  ],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    RefObjectSelectModule,
    TransactionsModule,
    PaymentMethodSelectModule
  ],
  exports: [
    MatchingComponent
  ]
})
export class MatchingModule {
}
