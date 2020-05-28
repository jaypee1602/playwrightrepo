import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentSchedulerFormComponent } from './payment-scheduler-form.component';
import { AccountsSelectModule } from '../../accounts-select/accounts-select.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ScheduleGridModule } from './schedule-grid/schedule-grid.module';
import {
  MatDatepickerModule,
  MatDividerModule,
  MatInputModule,
  MatNativeDateModule,
  MatSelectModule,
  MatButtonModule,
  MatSlideToggleModule,
  MatButtonToggleModule,
  MatProgressSpinnerModule
} from '@angular/material';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { DirectivesModule } from '@app/core/directives/directives.module';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';

@NgModule({
  declarations: [
    PaymentSchedulerFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ScheduleGridModule,
    DetailsRegistrationFormModule,
    MatDividerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    CostCentersSelectModule,
    AccountsSelectModule,
    MatButtonToggleModule,
    NumberInputModule,
    DirectivesModule
  ],
  exports: [
    PaymentSchedulerFormComponent
  ]
})
export class PaymentSchedulerFormModule { }
