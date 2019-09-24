import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import {
  MatBadgeModule,
  MatButtonModule,
  MatChipsModule,
  MatProgressSpinnerModule,
} from '@angular/material';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {MatchingComponent} from './matching.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';

@NgModule({
  declarations: [
    MatchingComponent
  ],
  imports: [
    CommonModule,
    InfoUnitGridModule,
    RefObjectSelectModule,
    MatChipsModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    TransactionsModule,
    PaymentMethodSelectModule,
    RouterModule
  ],
  exports: [
    MatchingComponent
  ]
})
export class MatchingModule {
}
