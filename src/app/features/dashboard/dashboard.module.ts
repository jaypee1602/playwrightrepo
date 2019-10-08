import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DashboardComponent} from './dashboard.component';
import {MatBadgeModule, MatCardModule, MatPaginatorModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
import {ChartsModule} from 'ng2-charts';
import {OrganigramComponent} from './organigram/organigram.component';
import {OpenPositionsComponent} from './open-positions/open-positions.component';
import {OverviewChartComponent} from './overview-chart/overview-chart.component';
import {GuvComponent} from './guv/guv.component';
import {TransactionsWidgetComponent} from './transactions-widget/transactions-widget.component';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {TransactionsListComponent} from './transactions-widget/transactions-list/transactions-list.component';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';
import {BankBalanceComponent} from './bank-balance/bank-balance.component';
import {LiquidityComponent} from './liquidity/liquidity.component';
import {RouterModule} from '@angular/router';

@NgModule({
  declarations: [
    DashboardComponent,
    OrganigramComponent,
    OpenPositionsComponent,
    OverviewChartComponent,
    GuvComponent,
    TransactionsWidgetComponent,
    TransactionsListComponent,
    BankBalanceComponent,
    LiquidityComponent],
  imports: [
    CommonModule,
    MatCardModule,
    MatBadgeModule,
    ChartsModule,
    MatTableModule,
    PaymentMethodSelectModule,
    MatProgressSpinnerModule,
    TransactionsModule,
    SettingsRefObjModule,
    MatPaginatorModule,
    RouterModule
  ]
})
export class DashboardModule {

}
