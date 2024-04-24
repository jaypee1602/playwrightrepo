import { Injectable } from '@angular/core';
import { Observable, zip } from 'rxjs';
import { JournalEntry, Paging } from '@app/shared/models';
import { HttpClient, HttpParams } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class JournalEntriesApiService {
  constructor(
    private http: HttpClient,
    private storeService: LocalStoreService,
  ) {}

  getAllJournalEntries(): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    return this.http.get<{ journalEntries: JournalEntry[]; pageable?: Paging }>(
      environment.api().journalEntriesApi,
    );
  }

  getAllJournalEntriesByInfoUnitId(
    infoUnitId: number,
  ): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http.get<{ journalEntries: JournalEntry[]; pageable?: Paging }>(
      environment.api().journalEntriesApi,
      httpOptions,
    );
  }

  getJournalEntriesByRefObjectId(
    refObjectId: number,
    page?: number,
    size?: number,
    date?: string,
    dateType?: string,
    statuses?: string[],
    sourceType?: string,
    approved?: boolean,
  ): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    let params = new HttpParams();
    if (statuses?.length > 0) {
      params = params.append('status', `${statuses.toString()}`);
    }
    if (sourceType) {
      params = params.append('sourceType', sourceType);
    }
    if (approved) {
      params = params.append('approved', approved);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    params = params.append('refObjectId', `${refObjectId}`);
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    page && (params = params.append('page', `${page}`));
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    date && (params = params.append(`${dateType}Month`, `${date}`));
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    size && (params = params.append('size', `${size}`));
    let JournalEntriesUrl = environment.api().journalEntriesApi;
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    (page || size) && (JournalEntriesUrl = `${JournalEntriesUrl}/paginated`);
    return this.http.get<{ journalEntries: JournalEntry[]; pageable?: Paging }>(JournalEntriesUrl, {
      params,
    });
  }

  updateJournalEntry(journalEntry: Partial<JournalEntry>): Observable<JournalEntry> {
    return this.http
      .put<{
        journalEntry: JournalEntry;
      }>(`${environment.api().journalEntriesApi}/${journalEntry.id}`, journalEntry)
      .pipe(map((data: { journalEntry: JournalEntry }) => data.journalEntry));
  }

  getJournalEntryById(id: number): Observable<JournalEntry> {
    return this.http
      .get(`${environment.api().journalEntriesApi}/${id}`)
      .pipe(map((data: { journalEntry: JournalEntry }) => data.journalEntry));
  }

  deleteJournalEntry(entryId: number): Observable<JournalEntry> {
    return this.http.delete<JournalEntry>(`${environment.api().journalEntriesApi}/${entryId}`);
  }

  deleteJournalEntries(entryIds: number[]): Observable<JournalEntry[]> {
    const ids = entryIds.map((entryId) => this.deleteJournalEntry(entryId));
    return zip(...ids);
  }

  updateJournalEntries(journalEntries: Partial<JournalEntry>[]): Observable<JournalEntry[]> {
    const entries = journalEntries.map((journalEntry) => this.updateJournalEntry(journalEntry));
    return zip(...entries);
  }

  createJournalEntryByInfoUnitId(infoUnitId: number, entry: JournalEntry): Observable<JournalEntry> {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http
      .post<{ journalEntry: JournalEntry }>(environment.api().journalEntriesApi, entry, httpOptions)
      .pipe(map(({ journalEntry }) => journalEntry));
  }

  createJournalEntryByRefObjectId(refObjectId: number, entry: JournalEntry): Observable<JournalEntry> {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);
    return this.http
      .post<{ journalEntry: JournalEntry }>(environment.api().journalEntriesApi, entry, {
        params,
      })
      .pipe(map(({ journalEntry }) => journalEntry));
  }

  createJournalEntriesByRefObjectId(
    refObjectId: number,
    journalEntries: JournalEntry[],
  ): Observable<JournalEntry[]> {
    const entries = journalEntries.map((entry) => this.createJournalEntryByRefObjectId(refObjectId, entry));
    return zip(...entries);
  }

  createJournalEntries(infoUnitId: number, journalEntries: JournalEntry[]): Observable<JournalEntry[]> {
    const entries = journalEntries.map((entry) => this.createJournalEntryByInfoUnitId(infoUnitId, entry));
    return zip(...entries);
  }

  getDistinctServiceDateEnds(filters): Observable<string[]> {
    let params = new HttpParams();
    params = params.append('refObjectId', filters.refObjectId);

    if (filters.statuses) {
      params = params.set('statuses', filters.statuses.toString());
    }
    if (filters?.dateRange?.fromDate) {
      params = params.append('fromServiceDateEnd', filters?.dateRange?.fromDate);
    }
    if (filters?.dateRange?.toDate) {
      params = params.append('toServiceDateEnd', filters?.dateRange?.toDate);
    }
    return this.http
      .get<{ distinctServiceDateStarts: string[] }>(
        `${environment.api().journalEntriesApi}/distinct-service-date-starts`,
        {
          params,
        },
      )
      .pipe(map(({ distinctServiceDateStarts }) => distinctServiceDateStarts));
  }

  getDistinctDocumentDates(filters): Observable<string[]> {
    let params = new HttpParams();
    params = params.append('refObjectId', filters.refObjectId);

    if (filters.statuses) {
      params = params.set('statuses', filters.statuses.toString());
    }
    if (filters?.dateRange?.fromDate) {
      params = params.append('fromDocumentDates', filters?.dateRange?.fromDate);
    }
    if (filters?.dateRange?.toDate) {
      params = params.append('toDocumentDates', filters?.dateRange?.toDate);
    }
    return this.http
      .get<{ distinctDocumentDates: string[] }>(
        `${environment.api().journalEntriesApi}/distinct-document-dates`,
        {
          params,
        },
      )
      .pipe(map(({ distinctDocumentDates }) => distinctDocumentDates));
  }

  getDistinctBookingDates(filters): Observable<string[]> {
    let params = new HttpParams();
    params = params.append('refObjectId', filters.refObjectId);

    if (filters.statuses) {
      params = params.set('statuses', filters.statuses.toString());
    }
    if (filters?.dateRange?.fromDate) {
      params = params.append('fromBookingDate', filters?.dateRange?.fromDate);
    }
    if (filters?.dateRange?.toDate) {
      params = params.append('toBookingDate', filters?.dateRange?.toDate);
    }
    return this.http
      .get<{ distinctBookingDates: string[] }>(
        `${environment.api().journalEntriesApi}/distinct-booking-dates`,
        {
          params,
        },
      )
      .pipe(map(({ distinctBookingDates }) => distinctBookingDates));
  }

  getDistinctPreliminaryVatDates(filters): Observable<string[]> {
    let params = new HttpParams();
    params = params.append('refObjectId', filters.refObjectId);
    if (filters.statuses) {
      params = params.set('statuses', filters.statuses.toString());
    }
    if (filters?.dateRange?.fromDate) {
      params = params.append('fromPreliminaryVatReturnDate', filters?.dateRange?.fromDate);
    }
    if (filters?.dateRange?.toDate) {
      params = params.append('toPreliminaryVatReturnDate', filters?.dateRange?.toDate);
    }
    return this.http
      .get<{ distinctPreliminaryVatReturnDates: string[] }>(
        `${environment.api().journalEntriesApi}/distinct-preliminary-vat-return-dates`,
        {
          params,
        },
      )
      .pipe(map(({ distinctPreliminaryVatReturnDates }) => distinctPreliminaryVatReturnDates));
  }
}
