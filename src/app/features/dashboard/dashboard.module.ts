import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DndModule } from 'ngx-drag-drop';
import { NgChartsModule } from 'ng2-charts';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { TransactionsModule } from '@app/features/bank-accounting/transactions/transactions.module';
import { SettingsRefObjModule } from '@app/features/settings/refObjects/refObjects.module';
import { ResizableModule } from 'angular-resizable-element';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { CategoriesTreeModule } from '@app/components/categories-tree/categories-tree.module';
import { AddWidgetsDialogComponent } from '@app/features/dashboard/add-widgets-dialog/add-widgets-dialog.component';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { OldDashboardComponent } from './dashboard.component';
import { OrganigramComponent } from './organigram/organigram.component';
import { GuvComponent } from './guv/guv.component';
import { TransactionsWidgetComponent } from './transactions-widget/transactions-widget.component';
import { TransactionsListComponent } from './transactions-widget/transactions-list/transactions-list.component';
import { WidgetsSelectorComponent } from './widgets-selector/widgets-selector.component';
import { TaskManagerComponent } from './task-manager/task-manager.component';
import { PaymentAccountsSumComponent } from './payment-accounts-sum/payment-accounts-sum.component';
import { PartnersWidgetComponent } from './partners-widget/partners-widget.component';
import { OpenPositionsComponent } from './open-positions/open-positions.component';
import { BankBalanceComponent } from './bank-balance/bank-balance.component';

@NgModule({
  declarations: [
    OldDashboardComponent,
    OrganigramComponent,
    GuvComponent,
    TransactionsWidgetComponent,
    TransactionsListComponent,
    TaskManagerComponent,
    WidgetsSelectorComponent,
    PaymentAccountsSumComponent,
    PartnersWidgetComponent,
    AddWidgetsDialogComponent,
    OpenPositionsComponent,
    BankBalanceComponent,
  ],
  imports: [
    SharedModule,
    NgChartsModule,
    PaymentMethodSelectModule,
    TransactionsModule,
    SettingsRefObjModule,
    BrowserModule,
    DndModule,
    ResizableModule,
    CardViewModule,
    RefObjectSelectModule,
    CategoriesTreeModule,
    TealUIModule,
  ],
})
export class OldDashboardModule {}
