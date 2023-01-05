import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { SharedModule } from '@app/shared/shared.module';
import { OrgChartModule } from 'angular13-organization-chart';
import { DashboardSidebarComponent } from './dashboard-sidebar/dashboard-sidebar.component';
import { DashboardComponent } from './dashboard.component';
import { OrganizationChartComponent } from './organization-chart/organization-chart.component';

@NgModule({
  declarations: [DashboardComponent, DashboardSidebarComponent, OrganizationChartComponent],
  imports: [SharedModule, BrowserModule, OrgChartModule],
})
export class DashboardModule {}
