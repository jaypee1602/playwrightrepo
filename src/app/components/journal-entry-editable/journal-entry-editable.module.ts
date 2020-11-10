import { NgModule } from '@angular/core';
import { JournalEntryEditableComponent } from './journal-entry-editable.component';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    JournalEntryEditableComponent
  ],
  imports: [
    SharedModule,
    DetailsRegistrationFormModule,
  ],
  exports: [
    JournalEntryEditableComponent
  ]
})
export class JournalEntryEditableModule { }
