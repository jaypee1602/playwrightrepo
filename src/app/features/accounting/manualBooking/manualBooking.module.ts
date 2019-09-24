import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManualBookingComponent } from './manualBooking.component';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { ManualBookingFormModule } from '@app/components/forms/manual-booking-form/manual-booking-form.module';

@NgModule({
  declarations: [
    ManualBookingComponent
  ],
  imports: [
    CommonModule,
    RefObjectSelectModule,
    ManualBookingFormModule
  ]
})
export class ManualBookingModule { }
