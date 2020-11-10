import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {DndModule} from 'ngx-drag-drop';
import {DashboardComponent} from './dashboard.component';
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
import {WidgetsSelectorComponent} from './widgets-selector/widgets-selector.component';
import {TaskManagerComponent} from './task-manager/task-manager.component';
import {ButtonModule} from '@app/components/button/button.module';
import {ResizableModule} from 'angular-resizable-element';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {NotificationModule} from '@app/components/notification/notification.module';
import {PaymentAccountsSumComponent} from './payment-accounts-sum/payment-accounts-sum.component';
import {PartnersWidgetComponent} from './partners-widget/partners-widget.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CategoriesTreeModule} from '@app/components/categories-tree/categories-tree.component.module';
import {AddWidgetsDialogComponent} from '@app/features/dashboard/add-widgets-dialog/add-widgets-dialog.component';
import { SharedModule } from '@app/shared/shared.module';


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
    LiquidityComponent,
    TaskManagerComponent,
    WidgetsSelectorComponent,
    PaymentAccountsSumComponent,
    PartnersWidgetComponent,
    AddWidgetsDialogComponent
  ],
  imports: [
    SharedModule,
    ChartsModule,
    PaymentMethodSelectModule,
    TransactionsModule,
    SettingsRefObjModule,
    BrowserModule,
    ButtonModule,
    DndModule,
    ResizableModule,
    CardViewModule,
    NotificationModule,
    RefObjectSelectModule,
    CategoriesTreeModule,
  ],
  entryComponents: [
    AddWidgetsDialogComponent
  ]
})
export class DashboardModule {

}
