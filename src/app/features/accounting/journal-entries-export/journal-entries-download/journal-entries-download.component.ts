import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntryExportService } from '@app/shared/services/local';
import { JournalEntryExportContainer } from '@app/shared/models';

interface DownloadModalData {
  export: boolean;
  year: string;
  selectedRefObjectId: number;
  exportContainer: JournalEntryExportContainer;
}

@Component({
  templateUrl: './journal-entries-download.component.html',
  styleUrls: ['./journal-entries-download.component.scss'],
  standalone: true,
  imports: [MatDialogTitle, PipesModule, TranslateModule],
})
export class JournalEntriesDownloadComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public dialogData: DownloadModalData,
    private dialogRef: MatDialogRef<JournalEntriesDownloadComponent>,
    public journalEntryExportService: JournalEntryExportService,
  ) {}

  close() {
    this.dialogRef.close();
  }

  download(includeDocuments: boolean) {
    if (this.dialogData.export) {
      this.journalEntryExportService.export(
        this.dialogData.year,
        this.dialogData.selectedRefObjectId,
        includeDocuments,
      );
    } else {
      this.journalEntryExportService.download(this.dialogData.exportContainer, includeDocuments);
    }
    this.close();
  }
}
