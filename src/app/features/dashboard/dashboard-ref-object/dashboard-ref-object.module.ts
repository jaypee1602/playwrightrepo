import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { StructureWidgetModule } from '@app/shared/components/structure-widget/structure-widget.module';
import { SharedModule } from '@app/shared/shared.module';

import { DndModule } from 'ngx-drag-drop';
import { DashboardGeneralModule } from '../dashboard-general/dashboard-general.module';
import { AssetsStructureWidgeDataComponent } from './assets-structure-widget/assets-structure-widget.component';
import { BalanceWidgetComponent } from './balance-widget/balance-widget.component';
import { BankAccountWidgetComponent } from './bank-account-widget/bank-account-widget.component';
import { DashboardRefObjectComponent } from './dashboard-ref-object.component';
import { AddWidgetsDialogComponent } from './moveable-widgets/add-widgets-dialog/add-widgets-dialog.component';
import { MoveableWidgetsComponent } from './moveable-widgets/moveable-widgets.component';
import { WidgetsSelectorComponent } from './moveable-widgets/widgets-selector/widgets-selector.component';
import { PartnersWidgetComponent } from './partners-widget/partners-widget.component';
import { RefObjectEarnWidgetComponent } from './ref-object-earn-widget/ref-object-earn-widget.component';
import { FinancialAssetsWidgetComponent } from './financial-assets-widget/financial-assets-widget.component';
import { FinancialAssetsWrapperComponent } from './financial-assets-wrapper/financial-assets-wrapper.component';
// eslint-disable-next-line max-len
import { FinancialAssetsDashboardCardComponent } from './financial-assets-wrapper/financial-assets-dashboard-card/financial-assets-dashboard-card.component';

@NgModule({
  declarations: [
    BalanceWidgetComponent,
    PartnersWidgetComponent,
    BankAccountWidgetComponent,
    DashboardRefObjectComponent,
    RefObjectEarnWidgetComponent,
    AssetsStructureWidgeDataComponent,
    MoveableWidgetsComponent,
    WidgetsSelectorComponent,
    AddWidgetsDialogComponent,
    FinancialAssetsWidgetComponent,
    FinancialAssetsWrapperComponent,
    FinancialAssetsDashboardCardComponent,
  ],
  exports: [
    BalanceWidgetComponent,
    PartnersWidgetComponent,
    BankAccountWidgetComponent,
    DashboardRefObjectComponent,
    RefObjectEarnWidgetComponent,
    AssetsStructureWidgeDataComponent,
    FinancialAssetsWidgetComponent,
    FinancialAssetsWrapperComponent,
    FinancialAssetsDashboardCardComponent,
  ],
  imports: [SharedModule, CardViewModule, DashboardGeneralModule, DndModule, StructureWidgetModule],
})
export class DashboardRefObjectModule {}
