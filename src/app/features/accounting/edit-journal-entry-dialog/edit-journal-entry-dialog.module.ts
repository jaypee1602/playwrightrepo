import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {
  MatButtonModule,
  MatDatepickerModule,
  MatDialogModule,
  MatDividerModule,
  MatInputModule,
  MatNativeDateModule, MatSelectModule
} from '@angular/material';
import {EditJournalEntryDialogComponent} from './edit-journal-entry-dialog.component';
import {ReactiveFormsModule} from '@angular/forms';
import {CostCentersSelectModule} from '@app/components/cost-center-select/cost-centers-select.module';
import {AccountsSelectModule} from '@app/components/accounts-select/accounts-select.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {MonthSelectModule} from '@app/components/month-select/month-select.module';
import {DirectivesModule} from '@app/core/directives/directives.module';
import {PipesModule} from '@app/core/pipes/pipes.module';

@NgModule({
  declarations: [
    EditJournalEntryDialogComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDividerModule,
    MatDividerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatSelectModule,
    NumberInputModule,
    AccountsSelectModule,
    CostCentersSelectModule,
    MonthSelectModule,
    DirectivesModule,
    PipesModule
  ],
  exports: [
    EditJournalEntryDialogComponent
  ]
})
export class EditJournalEntryDialogModule {
}
