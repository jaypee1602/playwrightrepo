import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { OrgChartModule } from 'angular13-organization-chart';

import { DndModule } from 'ngx-drag-drop';
import { DashboardGeneralComponent } from './dashboard-general.component';
import { OrganizationChartComponent } from './organization-chart/organization-chart.component';
import { WealthWidgetComponent } from './wealth-widgets-wrapper/wealth-widget/wealth-widget.component';
import { WealthWidgetsWrapperComponent } from './wealth-widgets-wrapper/wealth-widgets-wrapper.component';

const COMPONENTS_TO_EXPORT = [
  OrganizationChartComponent,
  DashboardGeneralComponent,
  WealthWidgetsWrapperComponent,
  WealthWidgetComponent,
];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule, OrgChartModule, CardViewModule, DndModule],
})
export class DashboardGeneralModule {}
