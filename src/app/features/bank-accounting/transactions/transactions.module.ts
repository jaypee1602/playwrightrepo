import {NgModule} from '@angular/core';
import {TransactionsContainer} from './transactions.container';
import {TransactionsComponent} from './transactions.component';
import {TransactionsGridComponent} from './transactions-grid/transactions-grid.component';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {CashBookDetailsModule} from '@app/features/bank-accounting/cash-book-details/cash-book-details.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    TransactionsContainer,
    TransactionsComponent,
    TransactionsGridComponent
  ],
  imports: [
    SharedModule,
    PaymentMethodSelectModule,
    CashBookDetailsModule,
    RefObjectSelectModule
  ],
  exports: [
    TransactionsComponent,
    TransactionsGridComponent
  ]
})
export class TransactionsModule {
}
