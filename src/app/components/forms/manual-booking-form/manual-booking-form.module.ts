import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManualBookingFormComponent } from './manual-booking-form.component';
import { AccountsSelectModule } from '../../accounts-select/accounts-select.module';
import { ReactiveFormsModule } from '@angular/forms';
import {
  MatDatepickerModule,
  MatDividerModule,
  MatInputModule,
  MatNativeDateModule,
  MatSelectModule,
  MatButtonModule,
  MatSlideToggleModule,
  MatCardModule,
  MatProgressSpinnerModule
} from '@angular/material';
import { CostCenterSelectModule } from '@app/components/cost-center-select/cost-center-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { DirectivesModule } from '@app/core/directives/directives.module';

@NgModule({
  declarations: [
    ManualBookingFormComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    ReactiveFormsModule,
    MatDividerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    CostCenterSelectModule,
    AccountsSelectModule,
    NumberInputModule,
    DirectivesModule
  ],
  exports: [
    ManualBookingFormComponent
  ]
})
export class ManualBookingFormModule { }
