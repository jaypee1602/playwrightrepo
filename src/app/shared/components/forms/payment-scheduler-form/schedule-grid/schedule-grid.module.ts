import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DetailsRegistrationFormModule } from '@app/shared/components/forms/details-registration-form/details-registration-form.module';
import { JournalEntryEditableModule } from '@app/shared/components/journal-entry-editable/journal-entry-editable.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';

import { ScheduleGridComponent } from './schedule-grid.component';

@NgModule({
  declarations: [ScheduleGridComponent],
  imports: [
    SharedModule,
    BrowserAnimationsModule,
    DetailsRegistrationFormModule,
    JournalEntryEditableModule,
    TealUIModule,
  ],
  exports: [ScheduleGridComponent],
})
export class ScheduleGridModule {}
