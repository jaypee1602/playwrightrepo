import { JournalEntryExportService } from './../../../../core/services/journal-entry-export.service';
import { JournalEntry, JournalEntryExportContainer, Account } from '@app/core/models';
import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {animate, state, style, transition, trigger} from '@angular/animations';

interface JournalEntryExportContainerAugmented extends JournalEntryExportContainer {
  $expanded?: boolean;
  $name?: string;
  $populatedJournalEntries?: JournalEntry[];
}

@Component({
  selector: 'do-journal-entries-export-containers-grid',
  templateUrl: './journal-entries-export-containers-grid.component.html',
  styleUrls: ['./journal-entries-export-containers-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class JournalEntriesExportContainersGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];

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

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private journalEntryExportService: JournalEntryExportService
  ) {
  }

  ngOnInit() {
  }

  startDownload(container: JournalEntryExportContainerAugmented) {
    delete container.$expanded;
    delete container.$name;
    this.download.emit(container as JournalEntryExportContainer);
  }

  private initTable(data = this._exportContainers) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.sort = this.sort;
  }

  private addSemanticContainerName() {
    if (!this._exportContainers) {
      return;
    }

    this._exportContainers = this._exportContainers
      .map(container => {
        return {
          ...container,
          $name: this.journalEntryExportService.getContainerName(container)
        };
      });
  }

  private populateJournalEntries() {
    if (!this._exportContainers || !this.journalEntries) {
      return;
    }

    this._exportContainers = this._exportContainers
      .map(container => {
        return {
          ...container,
          $populatedJournalEntries: container.journalEntryIds
            .map(id => this.journalEntries.find(entry => entry.id === id))
        };
      });
    this.initTable();
  }

}
