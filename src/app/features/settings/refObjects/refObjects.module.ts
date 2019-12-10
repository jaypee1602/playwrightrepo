import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RefObjectsComponent} from './refObjects.components';
import {ButtonModule} from '@app/components/button/button.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  MatButtonModule,
  MatCardModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatTooltipModule
} from '@angular/material';
import {NgxGraphModule} from '@swimlane/ngx-graph';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {RefObjectComponent} from '@app/features/settings/refObjects/ref-object/ref-object.component';
import {ChartComponent} from './chart/chart.component';

@NgModule({
  declarations: [
    RefObjectsComponent,
    RefObjectComponent,
    ChartComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    NgxGraphModule,
    CardViewModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  exports: [
    RefObjectsComponent,
    ChartComponent
  ]
})
export class SettingsRefObjModule {
}
