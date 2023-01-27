import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';

import { BankAccountWidgetComponent } from './bank-account-widget/bank-account-widget.component';
import { DashboardRefObjectComponent } from './dashboard-ref-object.component';
import { BalanceWidgetComponent } from './balance-widget/balance-widget.component';
import { PartnersWidgetComponent } from './partners-widget/partners-widget.component';
import { RefObjectEarnWidgetComponent } from './ref-object-earn-widget/ref-object-earn-widget.component';
import { AssetsStructureWidgeDataComponent } from './assets-structure-widget/assets-structure-widget.component';

@NgModule({
  declarations: [
    BalanceWidgetComponent,
    PartnersWidgetComponent,
    BankAccountWidgetComponent,
    DashboardRefObjectComponent,
    RefObjectEarnWidgetComponent,
    AssetsStructureWidgeDataComponent,
  ],
  exports: [
    BalanceWidgetComponent,
    PartnersWidgetComponent,
    BankAccountWidgetComponent,
    DashboardRefObjectComponent,
    RefObjectEarnWidgetComponent,
    AssetsStructureWidgeDataComponent,
  ],
  imports: [SharedModule, CardViewModule],
})
export class DashboardRefObjectModule {}
