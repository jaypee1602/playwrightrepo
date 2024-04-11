import { Injectable } from '@angular/core';

import { Store } from '@ngrx/store';
import { DateTypes, JournalEntry, JournalEntrySourceType, Paging, State } from '@app/shared/models';

import { EntityActions } from '@app/store/entities';
import { Observable } from 'rxjs/internal/Observable';
import {
  getJournalEntriesAll,
  getJournalEntriesIsLoading,
  getFilteredJournalEntry,
  getJournalEntryPagingByDate,
  getJournalEntryGroupedByDate,
  getJournalEntryById,
} from '@app/store/entities/journalEntries';
import { JournalEntriesApiService } from '@app/shared/services/api';

declare interface JournalEntryQueryDescriptor {
  infoUnitId?: number;
  refObjectId?: number;
  page?: number;
  size?: number;
  date?: string;
  dateType?: string;
  statuses?: string[];
  approved?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class JournalEntryFacadeService {
  constructor(
    private store: Store<State>,
    private journalEntryApiService: JournalEntriesApiService,
  ) {}

  public isJournalEntriesLoading(): Observable<boolean> {
    return this.store.select(getJournalEntriesIsLoading);
  }

  public getJournalEntryGroupedPagination(date): Observable<Paging> {
    return this.store.select(getJournalEntryPagingByDate(date));
  }

  public getJournalEntryById(id: number): Observable<JournalEntry> {
    return this.store.select(getJournalEntryById(id));
  }

  public getJournalEntriesByDate(date, dateType): Observable<JournalEntry[]> {
    return this.store.select(getJournalEntryGroupedByDate(date, dateType));
  }

  public getAllJournalEntries(): Observable<JournalEntry[]> {
    return this.store.select(getJournalEntriesAll);
  }

  public loadJournalEntries(queryDescriptor: JournalEntryQueryDescriptor, clearGroup = false): void {
    this.store.dispatch(
      EntityActions.JournalEntriesActions.JournalEntriesLoad({ ...queryDescriptor, clearGroup }),
    );
  }

  public loadJournalEntriesPaginated(
    queryDescriptor: {
      fromDate: string;
      dateType: DateTypes;
      size: number;
      toDate: string;
      refObjectId: number;
      statuses: string[];
      page: number;
      sourceType: string;
    },
    clearGroup = false,
  ): void {
    this.store.dispatch(
      EntityActions.JournalEntriesActions.JournalEntriesLoadPaginated({ ...queryDescriptor, clearGroup }),
    );
  }

  public removeJournalEntriesByGroupDate(date: string): void {
    this.store.dispatch(EntityActions.JournalEntriesActions.RemoveJournalEntriesByGroupDate({ date }));
  }

  public createJournalEntryByRefObjectId(journalEntry: JournalEntry, refObjectId: number): Promise<unknown> {
    return this.createJournalEntries([journalEntry], { refObjectId });
  }

  public createJournalEntriesByInfoUnitId(
    journalEntries: JournalEntry[],
    infoUnitId: number,
  ): Promise<unknown> {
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

  updateJournalEntries(journalEntries: Partial<JournalEntry>[]): void {
    const dontFetchPaymentInstances = [
      JournalEntrySourceType.MANUAL_BOOKING,
      JournalEntrySourceType.TX_ASSIGN,
      JournalEntrySourceType.IMPORT,
    ].includes(journalEntries[0]?.sourceType);

    return this.store.dispatch(
      EntityActions.JournalEntriesActions.UpdateJournalEntries({
        journalEntries,
        dontFetchPaymentInstances,
      }),
    );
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

  deleteJournalEntriesSuccess(entryIds: number[]): Promise<boolean> {
    return new Promise((resolve) => {
      this.store.dispatch(
        EntityActions.JournalEntriesActions.DeleteJournalEntriesSuccess({
          entryIds,
        }),
      );
    });
  }

  clearGroupedJournalEntries(): void {
    this.store.dispatch(EntityActions.JournalEntriesActions.ClearGroupedJournalEntries());
  }

  public getFilteredJournalEntry(filters: {
    refObjectId: number;
    dateType: DateTypes;
    statuses: string[];
    dateRange: { fromDate: Date; toDate: Date };
  }): Observable<unknown> {
    return this.store.select(getFilteredJournalEntry(filters));
  }

  public getGroupedJournalEntriesDates(filters): Observable<string[]> {
    switch (filters.dateType) {
      case DateTypes.serviceDateStart: {
        return this.journalEntryApiService.getDistinctServiceDateEnds(filters);
      }
      case DateTypes.preliminaryVatReturnDate: {
        return this.journalEntryApiService.getDistinctPreliminaryVatDates(filters);
      }
      case DateTypes.bookingDate: {
        return this.journalEntryApiService.getDistinctBookingDates(filters);
      }
      case DateTypes.documentDate: {
        return this.journalEntryApiService.getDistinctDocumentDates(filters);
      }
      default: {
        return this.journalEntryApiService.getDistinctPreliminaryVatDates(filters);
      }
    }
  }
}
