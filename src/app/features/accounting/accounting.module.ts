import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AccountingRoutingModule} from './accounting-routing.module';
import {ManualBookingModule} from './manualBooking/manualBooking.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AccountingRoutingModule,
    ManualBookingModule
  ]
})
export class AccountingModule {
}
