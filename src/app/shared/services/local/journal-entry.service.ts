import { map, distinctUntilChanged } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import isEqual from 'lodash/isEqual';

import { Store } from '@ngrx/store';
import { JournalEntry, JournalEntrySourceType, State } from '@app/shared/models';

import { EntityActions } from '@app/store/entities';
import { getJournalEntriesAll, getJournalEntriesIsLoading } from '@app/store/entities/journalEntries';
import { FormService } from '@app/shared/services/local/form.service';

declare interface JournalEntryQueryDescriptor {
  infoUnitId?: number;
  refObjectId?: number;
  page?: number;
  size?: number;
}

@Injectable({
  providedIn: 'root',
})
// should be removed and use  JournalEntryServiceFacadeService
export class JournalEntryService {
  isLoadingJournalEntries$: Observable<boolean>;

  eventScroll: Subject<boolean> = new Subject();

  journalEntries$: BehaviorSubject<Array<JournalEntry>> = new BehaviorSubject([]);

  constructor(
    private store: Store<State>,
    private formService: FormService,
  ) {
    this.isLoadingJournalEntries$ = this.store.select(getJournalEntriesIsLoading);

    this.store.select(getJournalEntriesAll).subscribe((journalEntries) => {
      this.journalEntries$.next(Array.from(new Set([...journalEntries])));
    });
  }

  getJournalEntryById(journalEntryId: number): Observable<JournalEntry> {
    throw Error('Not implemented');
  }

  loadJournalEntriesByRefObjectId(refObjectId: number): void {
    return this.loadJournalEntries({ refObjectId });
  }

  loadJournalEntries(queryDescriptor: JournalEntryQueryDescriptor): void {
    this.store.dispatch(EntityActions.JournalEntriesActions.JournalEntriesLoad(queryDescriptor));
  }

  // should be on selectors
  getJournalEntriesByInfoUnitId(
    infoUnitId: number,
    type: JournalEntrySourceType = JournalEntrySourceType.UPV,
  ): Observable<JournalEntry[]> {
    return this.journalEntries$.pipe(
      map((entries) =>
        entries
          .filter((entry) => entry.informationUnitId === infoUnitId)
          .filter((entry) => entry.sourceType === type),
      ),
      distinctUntilChanged((a, b) => isEqual(a, b)),
    );
  }

  // should be on selectors
  getJournalEntriesByRefObjectId(refObjectId: number): Observable<JournalEntry[]> {
    return this.journalEntries$.pipe(
      map((entries) => entries.filter((entry) => entry.refObjectId === refObjectId)),
      distinctUntilChanged((a, b) => isEqual(a, b)),
    );
  }

  createJournalEntryByRefObjectId(journalEntry: JournalEntry, refObjectId: number): Promise<unknown> {
    return this.createJournalEntries([journalEntry], { refObjectId });
  }

  createJournalEntriesByInfoUnitId(journalEntries: JournalEntry[], infoUnitId: number): Promise<unknown> {
    return this.createJournalEntries(journalEntries, { infoUnitId });
  }

  createJournalEntries(
    journalEntries: JournalEntry[],
    queryDescriptor: JournalEntryQueryDescriptor,
  ): Promise<unknown> {
    return new Promise((resolve) => {
      this.store.dispatch(
        EntityActions.JournalEntriesActions.CreateNewJournalEntries({
          journalEntries,
          ...queryDescriptor,
          resolve,
        }),
      );
    });
  }

  deleteJournalEntries(entryIds: number[], notify = false): Promise<boolean> {
    return new Promise((resolve) => {
      this.store.dispatch(
        EntityActions.JournalEntriesActions.DeleteJournalEntries({
          entryIds,
          notify,
          resolve,
        }),
      );
    });
  }
}
