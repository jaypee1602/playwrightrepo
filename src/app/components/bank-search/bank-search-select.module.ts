import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BankSearchSelectComponent} from './bank-search-select.component';
import {GenericTypeAheadSelectModule} from '../type-ahead-select/type-ahead-select.module';


@NgModule({
  declarations: [
    BankSearchSelectComponent
  ],
  imports: [
    CommonModule,
    GenericTypeAheadSelectModule
  ],
  exports: [
    BankSearchSelectComponent
  ]
})
export class BankSearchSelectModule {
}
