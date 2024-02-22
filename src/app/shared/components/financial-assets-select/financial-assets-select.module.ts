import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { FinancialAssetsSelectComponent } from './financial-assets-select.component';

@NgModule({
  declarations: [FinancialAssetsSelectComponent],
  imports: [SharedModule],
  exports: [FinancialAssetsSelectComponent],
})
export class FinancialAssetsSelectModule {}
