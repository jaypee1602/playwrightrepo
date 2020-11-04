import {NgModule} from '@angular/core';
import {RefObjectsComponent} from './refObjects.components';
import {ButtonModule} from '@app/components/button/button.module';
import {NgxGraphModule} from '@swimlane/ngx-graph';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {ChartComponent} from './chart/chart.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    RefObjectsComponent,
    ChartComponent
  ],
  imports: [
    SharedModule,
    ButtonModule,
    NgxGraphModule,
    CardViewModule,
  ],
  exports: [
    RefObjectsComponent,
    ChartComponent
  ]
})
export class SettingsRefObjModule {
}
