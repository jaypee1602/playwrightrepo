import {NgModule} from '@angular/core';
import {CostCentersSelectComponent} from './cost-centers-select.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    CostCentersSelectComponent
  ],
  imports: [
    SharedModule
  ],
  exports: [
    CostCentersSelectComponent
  ]
})
export class CostCentersSelectModule {
}
