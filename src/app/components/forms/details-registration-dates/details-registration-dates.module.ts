import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DetailsRegistrationDatesComponent} from './details-registration-dates.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {PipesModule} from '@app/core/pipes/pipes.module';
import {
  MatButtonModule,
  MatDatepickerModule,
  MatDividerModule,
  MatIconModule,
  MatInputModule,
  MatNativeDateModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSlideToggleModule,
  MatTooltipModule
} from '@angular/material';
import {CostCentersSelectModule} from '@app/components/cost-center-select/cost-centers-select.module';
import {AccountsSelectModule} from '@app/components/accounts-select/accounts-select.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {DirectivesModule} from '@app/core/directives/directives.module';
import {MonthSelectModule} from '@app/components/month-select/month-select.module';

@NgModule({
  declarations: [
    DetailsRegistrationDatesComponent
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
    MatButtonModule,
    MatSlideToggleModule,
    CostCentersSelectModule,
    MatProgressSpinnerModule,
    AccountsSelectModule,
    NumberInputModule,
    MonthSelectModule,
    PipesModule,
    DirectivesModule
  ],
  exports: [
    DetailsRegistrationDatesComponent
  ]
})
export class DetailsRegistrationDatesModule {
}
