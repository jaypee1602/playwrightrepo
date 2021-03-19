import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { CostCentersSelectComponent } from './cost-centers-select.component';

@NgModule({
  declarations: [CostCentersSelectComponent],
  imports: [SharedModule],
  exports: [CostCentersSelectComponent],
})
export class CostCentersSelectModule {}
