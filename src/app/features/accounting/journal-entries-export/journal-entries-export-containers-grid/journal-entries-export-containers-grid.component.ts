import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { JournalEntryExportService } from '@app/shared/services/local';
import { JournalEntry, JournalEntryExportContainer, Account } from '@app/shared/models';

interface JournalEntryExportContainerAugmented extends JournalEntryExportContainer {
  $name?: string;
  $populatedJournalEntries?: JournalEntry[];
}

@Component({
  selector: 'do-journal-entries-export-containers-grid',
  templateUrl: './journal-entries-export-containers-grid.component.html',
  styleUrls: ['./journal-entries-export-containers-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class JournalEntriesExportContainersGridComponent {
  dataSource: MatTableDataSource<JournalEntryExportContainerAugmented>;

  displayedColumns: string[];

  expandedElement: JournalEntryExportContainerAugmented | null;

  private _exportContainers: JournalEntryExportContainerAugmented[] = null;

  private _journalEntries: JournalEntry[];

  @Input() set exportContainers(exportContainers: JournalEntryExportContainerAugmented[]) {
    if (exportContainers) {
      this._exportContainers = exportContainers;
      this.displayedColumns = ['dateExported', 'createdColumn', 'downloadColumn', 'expandColumn'];
      this.addSemanticContainerName();
      this.populateJournalEntries();
    }
  }

  @Input()
  public get journalEntries(): JournalEntry[] {
    return this._journalEntries;
  }

  public set journalEntries(value: JournalEntry[]) {
    this._journalEntries = value;
    this.populateJournalEntries();
  }

  @Input() accounts: Account[] = [];

  @Output() download = new EventEmitter<JournalEntryExportContainer>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private journalEntryExportService: JournalEntryExportService) {}

  startDownload(container: JournalEntryExportContainerAugmented): void {
    this.download.emit(container as JournalEntryExportContainer);
  }

  private initTable(data = this._exportContainers) {
    this.dataSource = new MatTableDataSource<JournalEntryExportContainerAugmented>(data);
    this.dataSource.sort = this.sort;
  }

  private addSemanticContainerName() {
    if (!this._exportContainers) {
      return;
    }

    this._exportContainers = this._exportContainers.map((container) => ({
      ...container,
      $name: this.journalEntryExportService.getContainerName(container),
    }));
  }

  private populateJournalEntries() {
    if (!this._exportContainers || !this.journalEntries) {
      return;
    }

    this._exportContainers = this._exportContainers.map((container) => ({
      ...container,
      $populatedJournalEntries: container.journalEntryIds.map((id) =>
        this.journalEntries.find((entry) => entry.id === id),
      ),
    }));
    this.initTable();
  }
}
