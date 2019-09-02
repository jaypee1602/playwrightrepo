import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SettingsRefObjComponent} from './refObjects.component';
import {SettingsRefObjectsContainer} from './refObjects.container';
import {RefObjectNode} from './refObjectNode.component';
import {ButtonModule} from '@app/components/button/button.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule, MatCardModule, MatIconModule, MatInputModule, MatSelectModule, MatTooltipModule} from '@angular/material';
import {NgxGraphModule} from '@swimlane/ngx-graph';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {RefObjectComponent} from '@app/features/settings/refObjects/ref-object/ref-object.component';
import {ChartComponent} from './chart/chart.component';

@NgModule({
  declarations: [
    SettingsRefObjComponent,
    SettingsRefObjectsContainer,
    RefObjectNode,
    RefObjectComponent,
    ChartComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    NgxGraphModule,
    CardViewModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule
  ],
  exports: [
    SettingsRefObjectsContainer
  ]
})
export class SettingsRefObjModule {
}
