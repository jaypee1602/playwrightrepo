import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { CostCentersComponent } from './cost-centers.component';
import { CostCentersGridComponent } from './cost-centers-grid/cost-centers-grid.component';
import { UpsertCostCenterComponent } from './upsert-cost-center/upsert-cost-center.component';

@NgModule({
  declarations: [CostCentersComponent, CostCentersGridComponent, UpsertCostCenterComponent],
  imports: [SharedModule, RefObjectSelectModule, CardViewModule, TealUIModule],
  exports: [CostCentersComponent],
})
export class CostCentersModule {}
