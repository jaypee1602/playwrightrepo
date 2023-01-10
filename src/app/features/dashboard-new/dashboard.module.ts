import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { DashboardGeneralModule } from './dashboard-general/dashboard-general.module';
import { DashboardRefObjectTabsComponent } from './dashboard-ref-object-tabs/dashboard-ref-object-tabs.component';
import { DashboardRefObjectComponent } from './dashboard-ref-object/dashboard-ref-object.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardSidebarComponent } from './dashboard-sidebar/dashboard-sidebar.component';
import { DashboardComponent } from './dashboard.component';
import { PartnersWidgetComponent } from './partners-widget/partners-widget.component';

@NgModule({
  declarations: [
    DashboardComponent,
    DashboardSidebarComponent,
    DashboardRefObjectComponent,
    DashboardRefObjectTabsComponent,
    PartnersWidgetComponent,
  ],
  imports: [SharedModule, DashboardRoutingModule, MatTabsModule, DashboardGeneralModule, CardViewModule],
})
export class DashboardModule {}
