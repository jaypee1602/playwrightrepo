import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { TaxAccountsSelectComponent } from './tax-accounts-select.component';

@NgModule({
  declarations: [TaxAccountsSelectComponent],
  imports: [SharedModule, CommonModule],
  exports: [TaxAccountsSelectComponent],
})
export class TaxAccountsSelectModule {}
