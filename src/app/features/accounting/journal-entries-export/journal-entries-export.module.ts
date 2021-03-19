import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { DateTypesModule } from '@app/components/date-types/date-types.module';
import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntriesExportReviewGridComponent } from './journal-entries-export-review-grid/journal-entries-export-review-grid.component';
import { JournalEntriesGridModule } from '../journal-entries-grid/journalEntries-grid.component.module';
import { JournalEntriesExportContainersGridComponent } from './journal-entries-export-containers-grid/journal-entries-export-containers-grid.component'; // eslint-disable-line
import { JournalEntriesExportComponent } from './journal-entries-export.component';

@NgModule({
  imports: [
    SharedModule,
    DateTypesModule,
    RefObjectSelectModule,
    JournalEntriesGridModule,
  ],
  declarations: [
    JournalEntriesExportComponent,
    JournalEntriesExportContainersGridComponent,
    JournalEntriesExportReviewGridComponent,
  ],
})
export class JournalEntriesExportModule {}
