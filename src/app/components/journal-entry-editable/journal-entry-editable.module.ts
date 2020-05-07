import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JournalEntryEditableComponent } from './journal-entry-editable.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';

@NgModule({
  declarations: [
    JournalEntryEditableComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DetailsRegistrationFormModule,
    MatProgressSpinnerModule,
  ],
  exports: [
    JournalEntryEditableComponent
  ]
})
export class JournalEntryEditableModule { }
