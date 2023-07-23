import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { LanguageService } from '@app/shared/services/local/index';
import { BehaviorSubject, Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { JournalEntryExportContainer } from '@app/shared/models';
import { JournalEntriesActions } from '@app/core/entities/journalEntries/journalEntries.actions';
import {
  getJournalEntriesExportContainersIsLoading,
  getJournalEntriesExportContainers,
} from '../../../core/entities';

@Injectable({
  providedIn: 'root',
})
export class JournalEntryExportService {
  exportContainers$: BehaviorSubject<JournalEntryExportContainer[]> = new BehaviorSubject(null);

  isLoading$: Observable<boolean> = null;

  constructor(private languageService: LanguageService, private store: Store<State>) {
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

  export(yearMonth: string, refObjectId: number): void {
    this.store.dispatch(
      JournalEntriesActions.CreateNewExportContainer({
        refObjectId,
        yearMonth,
      }),
    );
  }

  load(refObjectId: number): void {
    this.store.dispatch(JournalEntriesActions.LoadExportContainers({ refObjectId }));
  }

  download(journalEntryContainer: JournalEntryExportContainer): void {
    this.store.dispatch(JournalEntriesActions.SaveExportContainerCsv({ journalEntryContainer }));
  }
}
