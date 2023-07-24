import { NgModule } from '@angular/core';
import { NgxGraphModule } from '@swimlane/ngx-graph';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { UnitQuotasModule } from '@app/shared/components/unit-quotas/unit-quotas.module';
import { TealUIModule } from '@teal-ui';
import { ChartComponent } from './chart/chart.component';
import { RefObjectsComponent } from './refObjects.components';

@NgModule({
  declarations: [RefObjectsComponent, ChartComponent],
  imports: [SharedModule, NgxGraphModule, CardViewModule, UnitQuotasModule, TealUIModule],
  exports: [RefObjectsComponent, ChartComponent],
})
export class SettingsRefObjModule {}
