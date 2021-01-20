import { JournalEntriesExportReviewGridComponent } from './journal-entries-export-review-grid/journal-entries-export-review-grid.component';
import { JournalEntriesGridModule } from '../journal-entries-grid/journalEntries-grid.component.module';
import { JournalEntriesExportContainersGridComponent } from './journal-entries-export-containers-grid/journal-entries-export-containers-grid.component';
import { RefObjectSelectModule } from './../../../components/ref-object-select/ref-object-select.module';
import { DateTypesModule } from './../../../components/date-types/date-types.module';
import { NgModule } from '@angular/core';
import { JournalEntriesExportComponent } from './journal-entries-export.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  imports: [
    SharedModule,
    DateTypesModule,
    RefObjectSelectModule,
    JournalEntriesGridModule
  ],
  declarations: [
    JournalEntriesExportComponent,
    JournalEntriesExportContainersGridComponent,
    JournalEntriesExportReviewGridComponent,
  ]
})
export class JournalEntriesExportModule { }
