import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManualBookingFormComponent } from './manual-booking-form.component';
import { AccountsSelectModule } from '../../accounts-select/accounts-select.module';
import { JournalEntryPositionsSidesModule } from '../../journal-entry-positions-sides/journal-entry-positions-sides.module';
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
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { DirectivesModule } from '@app/core/directives/directives.module';
import { MonthSelectModule } from '@app/components/month-select/month-select.module';
import { PipesModule } from '@app/core/pipes/pipes.module';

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
    CostCentersSelectModule,
    AccountsSelectModule,
    NumberInputModule,
    MonthSelectModule,
    JournalEntryPositionsSidesModule,
    PipesModule,
    DirectivesModule
  ],
  exports: [
    ManualBookingFormComponent
  ]
})
export class ManualBookingFormModule { }
