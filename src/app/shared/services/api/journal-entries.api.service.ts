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
  constructor(private http: HttpClient, private storeService: LocalStoreService) {}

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
  ): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    let params = new HttpParams();
    params = params.append('refObjectId', `${refObjectId}`);
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    page && (params = params.append('page', `${page}`));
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
      .put<{ journalEntry: JournalEntry }>(
        `${environment.api().journalEntriesApi}/${journalEntry.id}`,
        journalEntry,
      )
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
}
