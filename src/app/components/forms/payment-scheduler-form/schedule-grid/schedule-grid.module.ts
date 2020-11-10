import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ScheduleGridComponent } from './schedule-grid.component';
import { ButtonModule } from '@app/components/button/button.module';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';
import { JournalEntryEditableModule } from '@app/components/journal-entry-editable/journal-entry-editable.module';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    ScheduleGridComponent
  ],
  imports: [
    SharedModule,
    BrowserAnimationsModule,
    DetailsRegistrationFormModule,
    JournalEntryEditableModule,
    ButtonModule
  ],
  exports: [
    ScheduleGridComponent
  ]
})
export class ScheduleGridModule {
}
