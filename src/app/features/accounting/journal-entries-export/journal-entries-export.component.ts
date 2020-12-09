import { takeWhile } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { getBookingAccounts } from './../../../core/entities/index';
import { JournalEntry, Account, JournalEntryExportContainer } from '@app/core/models';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { JournalEntryExportService } from './../../../core/services/journal-entry-export.service';
import { Moment } from 'moment';
import { MatDatepicker } from '@angular/material';
import { Component, OnInit, OnDestroy } from '@angular/core';
import * as actions from '../accounting.actions';
import {getJournalEntries} from '../accounting.selectors';
import {UtilsService} from '@app/core/services';

@Component({
  selector: 'do-journal-entries-export',
  templateUrl: './journal-entries-export.component.html',
  styleUrls: ['./journal-entries-export.component.scss']
})
export class JournalEntriesExportComponent implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();

  selectedMonth: Date;
  selectedRefObjectId: number;
  journalEntries: JournalEntry[];
  currentJournalEntries: JournalEntry[];
  readonly now = new Date();
  accounts: Account[] = [];

  constructor(
    public journalEntryExportService: JournalEntryExportService,
    public utilsService: UtilsService,
    private store: Store<State>
  ) { }

  ngOnInit() {
  }

  export() {
    this.journalEntryExportService.export(this.selectedMonth, this.selectedRefObjectId);
  }

  onMonthSelect(date: Date, datepicker: MatDatepicker<Moment>) {
    this.selectedMonth = date;
    datepicker.close();
    this.populateExportJournalEntries();
  }

  handleDownload(exportContainer: JournalEntryExportContainer) {
    this.journalEntryExportService.download(exportContainer);
  }

  onSelectRefObject(refObject) {
    if (refObject) {
      const { id } = refObject;

      this.selectedRefObjectId = id;
      this.journalEntryExportService.load(this.selectedRefObjectId);
      this.store.dispatch(actions.getJournalEntriesByRefObject({ refObjectId: id }));

      const jeSubscription = this.store.select(getJournalEntries)
        .pipe(takeWhile(() => this.selectedRefObjectId === id))
        .subscribe(journalEntries => {
          this.journalEntries = journalEntries;
          this.populateExportJournalEntries();
        });
      const accountsSubscription = this.store.select(getBookingAccounts, {id})
        .pipe(takeWhile(() => this.selectedRefObjectId === id))
        .subscribe(accounts => this.accounts = [...accounts]);

      this.subscription
        .add(jeSubscription)
        .add(accountsSubscription);
    }
  }

  populateExportJournalEntries() {
    if (!this.selectedMonth || !this.journalEntries) {
      return;
    }
    const yearMonth = this.utilsService.dateToStringOfYearAndMonth(this.selectedMonth);
    this.currentJournalEntries = this.journalEntries.filter(je => je.preliminaryVatReturnDate === yearMonth);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
