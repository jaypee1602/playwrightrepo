import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';
import { JournalEntryEditableModule } from '@app/components/journal-entry-editable/journal-entry-editable.module';
import { SharedModule } from '@app/shared/shared.module';
import { ScheduleGridComponent } from './schedule-grid.component';

@NgModule({
  declarations: [ScheduleGridComponent],
  imports: [
    SharedModule,
    BrowserAnimationsModule,
    DetailsRegistrationFormModule,
    JournalEntryEditableModule,
  ],
  exports: [ScheduleGridComponent],
})
export class ScheduleGridModule {}
