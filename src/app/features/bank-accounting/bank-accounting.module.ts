import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TransactionsModule} from './transactions/transactions.module';
import {BankAccountingRoutingModule} from './bank-accounting-routing.module';
import {MatchingModule} from './matching/matching.module';
import {PayInfoUnitModule} from './pay-info-unit/pay-info-unit.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BankAccountingRoutingModule,
    TransactionsModule,
    MatchingModule,
    PayInfoUnitModule
  ]
})
export class BankAccountingModule {
}
