import { Injectable } from '@angular/core';
import { JournalEntryConnection } from '@app/shared/grapql/graphql-types';
import { Apollo, QueryRef } from 'apollo-angular';
import {
  JOURNAL_ENTRIES,
  JOURNAL_ENTRIES_MONTHS,
  JOURNAL_ENTRIES_YEARS,
} from '@app/shared/grapql/graphql-queries/journal-entries.query';

@Injectable({
  providedIn: 'root',
})
export class JournalEntriesGraphqlService {
  private journalEntryYearsQueryRef: QueryRef<{ journalEntryYears: number[] }>;

  private journalEntryMonthQueryRef: QueryRef<{ journalEntryMonths: string[] }>;

  private journalEntriesQueryRef: QueryRef<{ journalEntries: JournalEntryConnection }>;

  private savedCursor: string = null;

  constructor(private apollo: Apollo) {}

  public getMonth(params): QueryRef<{ journalEntryMonths: string[] }> {
    this.journalEntryMonthQueryRef = this.apollo.watchQuery<{
      journalEntryMonths: string[];
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: JOURNAL_ENTRIES_MONTHS,
      variables: {
        input: params,
      },
    });

    return this.journalEntryMonthQueryRef;
  }

  public getYears(params): QueryRef<{ journalEntryYears: number[] }> {
    this.journalEntryYearsQueryRef = this.apollo.watchQuery<{
      journalEntryYears: number[];
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: JOURNAL_ENTRIES_YEARS,
      variables: {
        input: params,
      },
    });
    return this.journalEntryYearsQueryRef;
  }

  public getJournalEntries(params): QueryRef<{ journalEntries: JournalEntryConnection }> {
    this.journalEntriesQueryRef = this.apollo.watchQuery<{
      journalEntries: JournalEntryConnection;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: JOURNAL_ENTRIES,
      variables: {
        input: {
          ...params,
        },
      },
    });

    return this.journalEntriesQueryRef;
  }
}
