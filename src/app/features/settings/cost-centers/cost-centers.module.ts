import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { CostCenterRoutingModule } from '@app/features/settings/cost-centers/cost-center-routing.module';
import { CostCenter1Component } from '@app/features/settings/cost-centers/cost-center-1/cost-center-1.component';
import { CostCenter2Component } from '@app/features/settings/cost-centers/cost-center-2/cost-center-2.component';
import { CostCentersComponent } from './cost-centers.component';
import { CostCentersGridComponent } from './cost-centers-grid/cost-centers-grid.component';
import { UpsertCostCenterComponent } from './upsert-cost-center/upsert-cost-center.component';

@NgModule({
  declarations: [
    CostCentersComponent,
    CostCentersGridComponent,
    UpsertCostCenterComponent,
    CostCenter1Component,
    CostCenter2Component,
  ],
  imports: [SharedModule, CostCenterRoutingModule, RefObjectSelectModule, CardViewModule, TealUIModule],
  exports: [CostCentersComponent],
})
export class CostCentersModule {}
