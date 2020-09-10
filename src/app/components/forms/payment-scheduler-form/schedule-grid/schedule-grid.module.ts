import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ScheduleGridComponent } from './schedule-grid.component';
import {
  MatButtonModule,
  MatIconModule,
  MatInputModule,
  MatDatepickerModule,
  MatTableModule
} from '@angular/material';
import { ButtonModule } from '@app/components/button/button.module';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';
import { JournalEntryEditableModule } from '@app/components/journal-entry-editable/journal-entry-editable.module';
import { FormsModule } from '@angular/forms';
import { DirectivesModule } from '@app/core/directives/directives.module';

@NgModule({
  declarations: [
    ScheduleGridComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    BrowserAnimationsModule,
    DetailsRegistrationFormModule,
    JournalEntryEditableModule,
    MatDatepickerModule,
    ButtonModule,
    DirectivesModule
  ],
  exports: [
    ScheduleGridComponent
  ]
})
export class ScheduleGridModule {
}
