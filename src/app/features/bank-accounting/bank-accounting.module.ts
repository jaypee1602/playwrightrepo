import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TransactionsModule} from './transactions/transactions.module';
import {BankAccountingRoutingModule} from './bank-accounting-routing.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BankAccountingRoutingModule,
    TransactionsModule
  ]
})
export class BankAccountingModule {
}
