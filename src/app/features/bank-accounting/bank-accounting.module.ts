import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CashBooksModule } from '@app/features/bank-accounting/cash-books/cash-books.module';
import { PaymentsModule } from '@app/features/bank-accounting/payments/payments.module';
import { DepotModule } from '@app/features/bank-accounting/depot/depot.module';
import { TransactionsModule } from './transactions/transactions.module';
import { BankAccountingRoutingModule } from './bank-accounting-routing.module';
import { MatchingModule } from './matching/matching.module';
import { PayInfoUnitModule } from './pay-info-unit/pay-info-unit.module';
import { CashBookDetailsModule } from './cash-books/cash-book-details/cash-book-details.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BankAccountingRoutingModule,
    TransactionsModule,
    MatchingModule,
    PayInfoUnitModule,
    CashBookDetailsModule,
    CashBooksModule,
    PaymentsModule,
    DepotModule,
  ],
})
export class BankAccountingModule {}
