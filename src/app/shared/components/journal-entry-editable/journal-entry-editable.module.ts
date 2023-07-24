import { NgModule } from '@angular/core';
import { DetailsRegistrationFormModule } from '@app/shared/components/forms/details-registration-form/details-registration-form.module';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntryEditableComponent } from './journal-entry-editable.component';

@NgModule({
  declarations: [JournalEntryEditableComponent],
  imports: [SharedModule, DetailsRegistrationFormModule],
  exports: [JournalEntryEditableComponent],
})
export class JournalEntryEditableModule {}
