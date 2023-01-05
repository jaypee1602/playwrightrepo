import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { OrgChartModule } from 'angular13-organization-chart';
import { DashboardGeneralComponent } from './dashboard-general.component';
import { OrganizationChartComponent } from './organization-chart/organization-chart.component';

@NgModule({
  declarations: [OrganizationChartComponent, DashboardGeneralComponent],
  exports: [OrganizationChartComponent, DashboardGeneralComponent],
  imports: [SharedModule, OrgChartModule],
})
export class DashboardGeneralModule {}
