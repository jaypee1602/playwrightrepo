import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TransactionsModule} from './transactions/transactions.module';
import {BankAccountingRoutingModule} from './bank-accounting-routing.module';
import {MatchingModule} from './matching/matching.module';
import {PayInfoUnitModule} from './pay-info-unit/pay-info-unit.module';
import {CashBooksModule} from './cash-books/cash-books.module';
import {CashBookDetailsModule} from './cash-book-details/cash-book-details.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BankAccountingRoutingModule,
    TransactionsModule,
    MatchingModule,
    PayInfoUnitModule,
    CashBooksModule,
    CashBookDetailsModule
  ]
})
export class BankAccountingModule {
}
