import {NgModule} from '@angular/core';
import {BankSearchSelectComponent} from './bank-search-select.component';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    BankSearchSelectComponent
  ],
  imports: [
    SharedModule
  ],
  exports: [
    BankSearchSelectComponent
  ]
})
export class BankSearchSelectModule {
}
