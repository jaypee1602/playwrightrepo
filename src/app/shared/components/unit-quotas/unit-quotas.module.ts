import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { UnitQuotasComponent } from './unit-quotas.component';

@NgModule({
  declarations: [UnitQuotasComponent],
  imports: [CommonModule, SharedModule, NumberInputModule],
  exports: [UnitQuotasComponent],
})
export class UnitQuotasModule {}
