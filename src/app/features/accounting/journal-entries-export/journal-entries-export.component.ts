import { ActivatedRoute, Router } from '@angular/router';
import { takeWhile } from 'rxjs/operators';
import {
  JournalEntry,
  Account,
  JournalEntryExportContainer,
  RefObject,
  JournalEntryStatus,
} from '@app/core/models';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Component } from '@angular/core';
import {
  UtilsService,
  JournalEntryExportService,
  AccountService,
} from '@app/core/services';
import { RRule } from 'rrule';

import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getJournalEntries } from '../accounting.selectors';
import * as actions from '../accounting.actions';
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

  constructor(
    public journalEntryExportService: JournalEntryExportService,
    public utilsService: UtilsService,
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private accountService: AccountService,
  ) {
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      this.currentJournalEntries = null;
      this.filteredContainers = null;

      const { refObjectId, viewMode, yearMonth } = params;

      this.viewMode = viewMode || null;
      this.yearMonth = yearMonth || this.yearMonth;

      if (refObjectId) {
        this.onSelectRefObject(parseInt(refObjectId, 10));
      }
    });
    this.journalEntryExportService.exportContainers$
      .pipe(untilDestroyed(this))
      .subscribe((containers) => {
        this.exportContainers = containers;
        this.buildExportReportsArray();
        this.filterExportContainers();
      });
  }

  export() {
    this.journalEntryExportService.export(
      this.yearMonth,
      this.selectedRefObjectId,
    );
  }

  handleDownload(exportContainer: JournalEntryExportContainer) {
    this.journalEntryExportService.download(exportContainer);
  }

  handleSelectRefObject(refObject: RefObject) {
    this.canExport =
      refObject && !refObject.clientNumber && !refObject.consultantNumber;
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

  private onSelectRefObject(id: number) {
    if (id) {
      this.selectedRefObjectId = id;
      this.journalEntryExportService.load(this.selectedRefObjectId);
      this.store.dispatch(
        actions.getJournalEntriesByRefObject({ refObjectId: id }),
      );

      this.store
        .select(getJournalEntries)
        .pipe(untilDestroyed(this))
        .pipe(takeWhile(() => this.selectedRefObjectId === id))
        .subscribe((journalEntries) => {
          this.journalEntries = journalEntries.filter(
            (item) =>
              item.status === JournalEntryStatus.REVIEWED ||
              item.status === JournalEntryStatus.EXPORTED,
          );
          this.buildDatesArray();
          this.buildExportReportsArray();
          this.populateExportJournalEntries();
        });
      this.accountService
        .getBookingAccounts(id)
        .pipe(untilDestroyed(this))
        .pipe(takeWhile(() => this.selectedRefObjectId === id))
        .subscribe((accounts) => (this.accounts = [...accounts]));
    }
  }

  private filterJournalEntriesByYearMonth(yearMonth: string): JournalEntry[] {
    return (this.journalEntries || []).filter(
      (je) => je.preliminaryVatReturnDate === yearMonth,
    );
  }

  private filterExportContainersByYearMonth(
    yearMonth: string,
  ): JournalEntryExportContainer[] {
    return (this.exportContainers || []).filter(
      (container) => container.dateExported === yearMonth,
    );
  }

  private buildDatesArray() {
    if (this.journalEntries && this.journalEntries[0]) {
      const startDate = this.utilsService.startOfYear(
        this.utilsService.dateStringToObject(
          this.journalEntries[0].preliminaryVatReturnDate,
        ),
      );

      const ruleObject: any = {
        freq: RRule.MONTHLY,
        bymonthday: -1,
        interval: 1,
        dtstart: startDate,
        until: this.utilsService.today(),
      };

      const rule = new RRule(ruleObject);
      const datesArray = rule
        .all()
        .map((date) => this.utilsService.dateToStringOfYearAndMonth(date));
      return (this.datesArray = datesArray);
    }
    return (this.datesArray = []);
  }

  private filterJournalEntriesByStatus(
    journalEntries: JournalEntry[],
    isExported: boolean,
  ): JournalEntry[] {
    return journalEntries.filter((je) =>
      isExported
        ? je.status === JournalEntryStatus.EXPORTED
        : je.status !== JournalEntryStatus.EXPORTED,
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
        exportedCount = this.filterJournalEntriesByStatus(journalEntries, true)
          .length;
        availableCount = this.filterJournalEntriesByStatus(
          journalEntries,
          false,
        ).length;
      }
      return {
        exported: exportedCount,
        available: availableCount,
        containers: containers.length,
        yearMonth,
      };
    });
  }

  private filterExportContainers() {
    if (
      !this.yearMonth ||
      this.viewMode !== ViewModes.containers ||
      !this.exportContainers
    ) {
      return;
    }
    this.filteredContainers = this.filterExportContainersByYearMonth(
      this.yearMonth,
    );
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
