import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { BankSearchSelectComponent } from './bank-search-select.component';

@NgModule({
  declarations: [BankSearchSelectComponent],
  imports: [SharedModule],
  exports: [BankSearchSelectComponent],
})
export class BankSearchSelectModule {}
