import { BehaviorSubject, Observable } from 'rxjs';

import { Injectable } from '@angular/core';
import { UtilsService } from '@app/core/services/utils.service';

import { JournalEntryExportContainer } from '@app/core/models';
import { getJournalEntriesExportContainersIsLoading, getJournalEntriesExportContainers } from '@app/core/entities';
import { JournalEntriesActions } from '@app/core/entities/journalEntries';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@Injectable({
  providedIn: 'root'
})
export class JournalEntryExportService {

  exportContainers$: BehaviorSubject<JournalEntryExportContainer[]> = new BehaviorSubject(null);
  isLoading$: Observable<boolean> = null;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>
    ) {
    this.isLoading$ = this.store.select(getJournalEntriesExportContainersIsLoading);
    this.store.select(getJournalEntriesExportContainers)
      .subscribe(exportContainers =>
        this.exportContainers$.next(exportContainers));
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
