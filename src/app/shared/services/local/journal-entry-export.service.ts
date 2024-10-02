import { Store } from '@ngrx/store';
import { LanguageService } from '@app/shared/services/local/index';
import { BehaviorSubject, Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { JournalEntryExportContainer, State } from '@app/shared/models';
import { JournalEntriesActions } from '@app/store/entities/journalEntries/journalEntries.actions';
import {
  getJournalEntriesExportContainers,
  getJournalEntriesExportContainersIsLoading,
} from '@app/store/entities/journalEntries';

@Injectable({
  providedIn: 'root',
})
export class JournalEntryExportService {
  exportContainers$: BehaviorSubject<JournalEntryExportContainer[]> = new BehaviorSubject(null);

  isLoading$: Observable<boolean> = null;

  constructor(
    private languageService: LanguageService,
    private store: Store<State>,
  ) {
    this.isLoading$ = this.store.select(getJournalEntriesExportContainersIsLoading);
    this.store
      .select(getJournalEntriesExportContainers)
      .subscribe((exportContainers) => this.exportContainers$.next(exportContainers));
  }

  getContainerName(container: JournalEntryExportContainer): string {
    const monthString = container.dateExported.split('-')[1];
    const monthName = this.languageService.getMonthByNumber(parseInt(monthString, 10));
    return `${monthName}_${container.index}`;
  }

  export(yearMonth: string, refObjectId: number, includeDocuments: boolean): void {
    this.store.dispatch(
      JournalEntriesActions.CreateNewExportContainer({
        refObjectId,
        yearMonth,
        includeDocuments,
      }),
    );
  }

  load(refObjectId: number): void {
    this.store.dispatch(JournalEntriesActions.LoadExportContainers({ refObjectId }));
  }

  download(journalEntryContainer: JournalEntryExportContainer, includeDocuments = false): void {
    this.store.dispatch(
      JournalEntriesActions.SaveExportContainerCsv({ journalEntryContainer, includeDocuments }),
    );
  }
}
