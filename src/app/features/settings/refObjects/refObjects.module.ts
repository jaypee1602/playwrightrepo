import { NgModule } from '@angular/core';
import { NgxGraphModule } from '@swimlane/ngx-graph';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { ChartComponent } from './chart/chart.component';
import { RefObjectsComponent } from './refObjects.components';

@NgModule({
  declarations: [RefObjectsComponent, ChartComponent],
  imports: [SharedModule, NgxGraphModule, CardViewModule],
  exports: [RefObjectsComponent, ChartComponent],
})
export class SettingsRefObjModule {}
