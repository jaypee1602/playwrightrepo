import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CostCentersComponent} from './cost-centers.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CostCentersGridComponent} from './cost-centers-grid/cost-centers-grid.component';
import {
  MatButtonModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatRadioModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {UpsertCostCenterComponent} from './upsert-cost-center/upsert-cost-center.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CardViewModule} from '@app/components/card-view/card-view.module';

@NgModule({
  declarations: [
    CostCentersComponent,
    CostCentersGridComponent,
    UpsertCostCenterComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    MatRadioModule,
    MatProgressSpinnerModule,
    RefObjectSelectModule,
    CardViewModule
  ],
  exports: [CostCentersComponent]
})
export class CostCentersModule {
}
