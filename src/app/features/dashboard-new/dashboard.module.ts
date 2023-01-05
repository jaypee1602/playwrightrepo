import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { SharedModule } from '@app/shared/shared.module';
import { OrgChartModule } from 'angular13-organization-chart';
import { DashboardRefObjectTabsComponent } from './dashboard-ref-object-tabs/dashboard-ref-object-tabs.component';
import { DashboardRefObjectComponent } from './dashboard-ref-object/dashboard-ref-object.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardSidebarComponent } from './dashboard-sidebar/dashboard-sidebar.component';
import { DashboardComponent } from './dashboard.component';
import { OrganizationChartComponent } from './organization-chart/organization-chart.component';

@NgModule({
  declarations: [
    DashboardComponent,
    DashboardSidebarComponent,
    DashboardRefObjectComponent,
    DashboardRefObjectTabsComponent,
    OrganizationChartComponent,
  ],
  imports: [SharedModule, DashboardRoutingModule, MatTabsModule, OrgChartModule],
})
export class DashboardModule {}
