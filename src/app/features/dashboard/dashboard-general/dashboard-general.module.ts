import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { OrgChartModule } from 'angular13-organization-chart';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';

import { TopChartComponent } from './top-chart/top-chart.component';
import { OrganizationChartComponent } from './organization-chart/organization-chart.component';
import { DashboardGeneralComponent } from './dashboard-general.component';

const COMPONENTS_TO_EXPORT = [OrganizationChartComponent, DashboardGeneralComponent, TopChartComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule, OrgChartModule, CardViewModule],
})
export class DashboardGeneralModule {}
