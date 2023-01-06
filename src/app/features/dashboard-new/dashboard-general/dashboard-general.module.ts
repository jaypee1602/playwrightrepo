import { NgModule } from '@angular/core';
import { NgChartsModule } from 'ng2-charts';
import { SharedModule } from '@app/shared/shared.module';
import { OrgChartModule } from 'angular13-organization-chart';

import { TopChartComponent } from './top-chart/top-chart.component';
import { DashboardGeneralComponent } from './dashboard-general.component';
import { OrganizationChartComponent } from './organization-chart/organization-chart.component';

@NgModule({
  declarations: [OrganizationChartComponent, DashboardGeneralComponent, TopChartComponent],
  exports: [OrganizationChartComponent, DashboardGeneralComponent, TopChartComponent],
  imports: [SharedModule, OrgChartModule, NgChartsModule],
})
export class DashboardGeneralModule {}
