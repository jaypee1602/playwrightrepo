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
import { FinancialAssetsWidgetComponent } from './financial-assets-widget/financial-assets-widget.component';
import { AddWidgetsDialogComponent } from './moveable-widgets/add-widgets-dialog/add-widgets-dialog.component';
import { MoveableWidgetsComponent } from './moveable-widgets/moveable-widgets.component';
import { WidgetsSelectorComponent } from './moveable-widgets/widgets-selector/widgets-selector.component';
import { RefObjectEarnWidgetComponent } from './ref-object-earn-widget/ref-object-earn-widget.component';
import { PartnerCreditorsWidgetComponent } from './partner-creditors-widget/partner-creditors-widget.component';
import { PartnerCreditorsWidgetService } from './partner-creditors-widget/partner-creditors-widget.service';

import { TealUISkeletonComponent } from '@teal-ui';


@NgModule({
  declarations: [
    BalanceWidgetComponent,
    PartnerCreditorsWidgetComponent,
    BankAccountWidgetComponent,
    DashboardRefObjectComponent,
    RefObjectEarnWidgetComponent,
    AssetsStructureWidgeDataComponent,
    MoveableWidgetsComponent,
    WidgetsSelectorComponent,
    AddWidgetsDialogComponent,
    FinancialAssetsWidgetComponent,
  ],
  exports: [
    BalanceWidgetComponent,
    PartnerCreditorsWidgetComponent,
    BankAccountWidgetComponent,
    DashboardRefObjectComponent,
    RefObjectEarnWidgetComponent,
    AssetsStructureWidgeDataComponent,
    FinancialAssetsWidgetComponent,
  ],
  providers: [
    PartnerCreditorsWidgetService,
  ],
  imports: [
    SharedModule,
    CardViewModule,
    DashboardGeneralModule,
    DndModule,
    StructureWidgetModule,
    TealUISkeletonComponent
  ],
})
export class DashboardRefObjectModule { }
