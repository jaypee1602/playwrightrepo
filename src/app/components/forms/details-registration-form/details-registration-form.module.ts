import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DetailsRegistrationFormComponent} from './details-registration-form.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  MatDatepickerModule,
  MatDividerModule,
  MatIconModule,
  MatInputModule,
  MatNativeDateModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatTooltipModule
} from '@angular/material';
import {CostCenterSelectModule} from '@app/components/cost-center-select/cost-center-select.module';
import {AccountsSelectModule} from '@app/components/accounts-select/accounts-select.module';

@NgModule({
  declarations: [
    DetailsRegistrationFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatDividerModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    CostCenterSelectModule,
    MatProgressSpinnerModule,
    AccountsSelectModule
  ],
  exports: [
    DetailsRegistrationFormComponent
  ]
})
export class DetailsRegistrationFormModule {
}
