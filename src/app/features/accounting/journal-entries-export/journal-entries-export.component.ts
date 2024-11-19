import { ActivatedRoute, Router } from '@angular/router';
import { takeWhile } from 'rxjs/operators';
import {
  JournalEntry,
  Account,
  JournalEntryExportContainer,
  RefObject,
  JournalEntryStatus,
  JournalEntrySourceType,
} from '@app/shared/models';
import { Component } from '@angular/core';
import {
  UtilsService,
  JournalEntryExportService,
  AccountService,
  JournalEntryService,
} from '@app/shared/services/local';
import { RRule } from 'rrule';

import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDialog } from '@angular/material/dialog';
import { JournalEntriesDownloadComponent } from './journal-entries-download/journal-entries-download.component';
import { ExportReport, ViewModes } from './@types/journal-entries-export.model';

@UntilDestroy()
@Component({
  selector: 'do-journal-entries-export',
  templateUrl: './journal-entries-export.component.html',
  styleUrls: ['./journal-entries-export.component.scss'],
})
export class JournalEntriesExportComponent {
  selectedRefObjectId: number;

  journalEntries: JournalEntry[];

  currentJournalEntries: JournalEntry[];

  readonly now = new Date();

  accounts: Account[] = [];

  viewMode: ViewModes = null;

  yearMonth: string = null;

  datesArray: string[] = [];

  exportContainers: JournalEntryExportContainer[] = null;

  filteredContainers: JournalEntryExportContainer[] = null;

  exportReportsArray: ExportReport[] = [];

  canExport = true;

  readonly currentYear = this.utilsService.currentYearAsNumber();

  activeYear = this.utilsService.currentYearAsNumber();

  constructor(
    public journalEntryExportService: JournalEntryExportService,
    public utilsService: UtilsService,
    private route: ActivatedRoute,
    private router: Router,
    private accountService: AccountService,
    private journalEntryService: JournalEntryService,
    private dialog: MatDialog,
  ) {
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      this.currentJournalEntries = null;
      this.filteredContainers = null;

      const { refObjectId, viewMode, yearMonth } = params;

      this.viewMode = viewMode || null;
      if (yearMonth) {
        this.yearMonth = yearMonth;
        const [year] = yearMonth.split('-');
        this.activeYear = Number(year) < this.activeYear ? Number(year) : this.activeYear;
      }
      if (refObjectId) {
        this.onSelectRefObject(Number(refObjectId));
      }
    });
    this.journalEntryExportService.exportContainers$.pipe(untilDestroyed(this)).subscribe((containers) => {
      this.exportContainers = containers;
      this.buildExportReportsArray();
      this.filterExportContainers();
    });
  }

  openDownloadModal(isExport: boolean, exportContainer?: JournalEntryExportContainer): void {
    this.dialog.open(JournalEntriesDownloadComponent, {
      width: '552px',
      panelClass: 'dialog-centered',
      data: {
        export: isExport,
        year: this.yearMonth,
        selectedRefObjectId: this.selectedRefObjectId,
        exportContainer,
      },
    });
  }

  handleSelectRefObject(refObject: RefObject): void {
    this.canExport = refObject && !refObject.clientNumber && !refObject.consultantNumber;
    if (refObject && this.selectedRefObjectId !== refObject.id) {
      const { id } = refObject;
      this.onSelectRefObject(id);
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { refObjectId: id },
        queryParamsHandling: '',
      });
    }
  }

  onChangeYear(year: number): void {
    this.activeYear = year;
    this.buildDatesArray();
    this.buildExportReportsArray();
  }

  private onSelectRefObject(id: number) {
    if (id) {
      this.selectedRefObjectId = id;
      this.journalEntryExportService.load(this.selectedRefObjectId);
      this.journalEntryService.loadJournalEntriesByRefObjectId(id);
      this.journalEntryService
        .getJournalEntriesByRefObjectId(id)
        .pipe(untilDestroyed(this))
        .pipe(takeWhile(() => this.selectedRefObjectId === id))
        .subscribe((journalEntries) => {
          this.journalEntries = journalEntries.filter(
            (item) =>
              (item.status === JournalEntryStatus.REVIEWED || item.status === JournalEntryStatus.EXPORTED) &&
              item.sourceType !== JournalEntrySourceType.IMPORT,
          );
          this.buildDatesArray();
          this.buildExportReportsArray();
          this.populateExportJournalEntries();
        });
      this.accountService
        .getBookingAccounts(id)
        .pipe(untilDestroyed(this))
        .pipe(takeWhile(() => this.selectedRefObjectId === id))
        .subscribe((accounts) => {
          this.accounts = [...accounts];
        });
    }
  }

  private filterJournalEntriesByYearMonth(yearMonth: string): JournalEntry[] {
    return (this.journalEntries || []).filter((je) => je.preliminaryVatReturnDate === yearMonth);
  }

  private filterExportContainersByYearMonth(yearMonth: string): JournalEntryExportContainer[] {
    return (this.exportContainers || []).filter((container) => container.dateExported === yearMonth);
  }

  private buildDatesArray() {
    if (this.journalEntries?.length) {
      const startDate = this.utilsService.startOfYear(this.utilsService.yearNumberToDate(this.activeYear));
      const endDate = this.utilsService.endOfYear(this.utilsService.yearNumberToDate(this.activeYear));

      const ruleObject = {
        freq: RRule.MONTHLY,
        bymonthday: -1,
        interval: 1,
        dtstart: startDate,
        until: endDate,
      };

      const rule = new RRule(ruleObject);
      this.datesArray = rule.all().map((date) => this.utilsService.dateToStringOfYearAndMonth(date));
      return this.datesArray;
    }
    this.datesArray = [];
    return this.datesArray;
  }

  private filterJournalEntriesByStatus(journalEntries: JournalEntry[], isExported: boolean): JournalEntry[] {
    return journalEntries.filter((je) =>
      isExported ? je.status === JournalEntryStatus.EXPORTED : je.status !== JournalEntryStatus.EXPORTED,
    );
  }

  private buildExportReportsArray() {
    if (!this.journalEntries || !this.exportContainers) {
      return;
    }
    this.exportReportsArray = this.datesArray.map((yearMonth) => {
      const journalEntries = this.filterJournalEntriesByYearMonth(yearMonth);
      const containers = this.filterExportContainersByYearMonth(yearMonth);
      let exportedCount = 0;
      let availableCount = 0;
      if (journalEntries.length) {
        exportedCount = this.filterJournalEntriesByStatus(journalEntries, true).length;
        availableCount = this.filterJournalEntriesByStatus(journalEntries, false).length;
      }
      return {
        exported: exportedCount,
        available: availableCount,
        containers: containers.length || null,
        yearMonth,
      };
    });
  }

  private filterExportContainers() {
    if (!this.yearMonth || this.viewMode !== ViewModes.containers || !this.exportContainers) {
      return;
    }
    this.filteredContainers = this.filterExportContainersByYearMonth(this.yearMonth);
  }

  private populateExportJournalEntries() {
    if (!this.yearMonth || this.viewMode === ViewModes.containers) {
      return;
    }
    this.currentJournalEntries = this.filterJournalEntriesByStatus(
      this.filterJournalEntriesByYearMonth(this.yearMonth),
      this.viewMode === ViewModes.exported,
    );
  }
}
