import { Store } from '@ngrx/store';
import { State } from '../../core/store';
import { LanguageService } from '../../shared/services/language/language.service';
import { BehaviorSubject, Observable } from 'rxjs';

import { Injectable } from '@angular/core';
import { UtilsService } from '../services/utils.service';

import { JournalEntryExportContainer } from '../../core/models';
import { getJournalEntriesExportContainersIsLoading, getJournalEntriesExportContainers } from '../../core/entities';
import { JournalEntriesActions } from '../entities/journalEntries/journalEntries.actions';

@Injectable({
  providedIn: 'root'
})
export class JournalEntryExportService {

  exportContainers$: BehaviorSubject<JournalEntryExportContainer[]> = new BehaviorSubject(null);
  isLoading$: Observable<boolean> = null;

  constructor(
    private utilsService: UtilsService,
    private languageService: LanguageService,
    private store: Store<State>
  ) {
    this.isLoading$ = this.store.select(getJournalEntriesExportContainersIsLoading);
    this.store.select(getJournalEntriesExportContainers)
      .subscribe(exportContainers =>
        this.exportContainers$.next(exportContainers));
  }

  getContainerName(container: JournalEntryExportContainer) {
    const monthString = container.dateExported.split('-')[1];
    const monthName = this.languageService.getMonthByNumber(parseInt(monthString, 10));
    return `${monthName}_${container.index}`;
  }

  export(date: Date, refObjectId) {
    const yearMonth = this.utilsService.dateToStringOfYearAndMonth(date);
    this.store.dispatch(JournalEntriesActions.CreateNewExportContainer({refObjectId, yearMonth}));
  }

  load(refObjectId) {
    this.store.dispatch(JournalEntriesActions.LoadExportContainers({refObjectId}));
  }

  download(journalEntryContainer: JournalEntryExportContainer) {
    this.store.dispatch(JournalEntriesActions.SaveExportContainerCsv({journalEntryContainer}));
  }

}
