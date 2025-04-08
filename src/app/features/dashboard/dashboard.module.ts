import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { SharedModule } from '@app/shared/shared.module';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardGeneralModule } from './dashboard-general/dashboard-general.module';
import { DashboardRefObjectModule } from './dashboard-ref-object/dashboard-ref-object.module';

import { DashboardRefObjectModule as LDashboardRefObjectModule } from './temp/dashboard-ref-object.module';

import { DashboardComponent } from './dashboard.component';
import { DashboardSidebarComponent } from './dashboard-sidebar/dashboard-sidebar.component';
import { DashboardRefObjectTabsComponent } from './dashboard-ref-object-tabs/dashboard-ref-object-tabs.component';
import { MoveableWidgetsService } from './temp/moveable-widgets/moveable-widgets.service';
import { FinancialAssetsWrapperComponent } from './temp/financial-assets-wrapper/financial-assets-wrapper.component';
// eslint-disable-next-line max-len
import { FinancialAssetsDashboardCardComponent } from './temp/financial-assets-wrapper/financial-assets-dashboard-card/financial-assets-dashboard-card.component';
import { MoveableWealthWidgetsService } from './dashboard-general/wealth-widgets-wrapper/moveable-wealth-widgets.service';

import { DashboardService } from './dashboard.service';
import { TealUIButtonComponent } from '@teal-ui';


@NgModule({
  declarations: [
    DashboardComponent,
    DashboardSidebarComponent,
    DashboardRefObjectTabsComponent,
    FinancialAssetsWrapperComponent,
  ],
  imports: [
    SharedModule,
    MatTabsModule,
    DashboardGeneralModule,
    FinancialAssetsDashboardCardComponent,
    DashboardRoutingModule,
    DashboardRefObjectModule,
    LDashboardRefObjectModule,
    TealUIButtonComponent,
  ],
  providers: [
    DashboardService,
    MoveableWidgetsService,
    MoveableWealthWidgetsService
  ],
})
export class DashboardModule { }
