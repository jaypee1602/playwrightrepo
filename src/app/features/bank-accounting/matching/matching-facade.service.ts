import { Injectable } from '@angular/core';
import { Matching, State, TransactionAssign } from '@app/shared/models';
import { EntityActions } from '@app/store/entities';
import {
  getFilteredMatching,
  getMatchingsAll,
  getMatchingsIsLoading,
  MatchingsEffects,
} from '@app/store/entities/matchings';
import { getFilteredTransaction, getTransactionAssignsAll } from '@app/store/entities/transactionAssigns';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { MatchingApiService } from '@app/shared/services/api';

@Injectable({
  providedIn: 'root',
})
export class MatchingFacadeService {
  constructor(
    private store: Store<State>,
    private matchingsEffects: MatchingsEffects,
    private matchingApiService: MatchingApiService,
  ) {}

  public createMatching(matching: {
    paymentInstanceIds: number[];
    transactionIds: number[];
    refObjectId: number;
    bankAccountIds: number | number[];
    differenceAction?;
  }): void {
    this.store.dispatch(EntityActions.MatchingsActions.CreateMatching(matching));
  }

  public updateMatching(matching: {
    paymentInstanceIds: number[];
    transactionIds: number[];
    matchingId: number;
    bankAccountIds: number | number[];
    differenceAction;
  }): void {
    this.store.dispatch(EntityActions.MatchingsActions.UpdateMatching(matching));
  }

  public getMatchings(): Observable<Matching[]> {
    return this.store.select(getMatchingsAll);
  }

  public getMatchigsCreateDate(refObjectId: number): Observable<Date[]> {
    return this.store
      .select(getMatchingsAll)
      .pipe(
        map((matchings: Matching[]) =>
          matchings
            ?.filter(
              (matching: Matching) =>
                matching?.paymentInstances?.[0]?.journalEntries?.[0]?.refObjectId === refObjectId,
            )
            ?.map((matching: Matching) => new Date(matching?.created)),
        ),
      );
  }

  public getTransactionAssignCreateDate(): Observable<Date[]> {
    return this.store
      .select(getTransactionAssignsAll)
      .pipe(
        map((transactions: TransactionAssign[]) =>
          transactions?.map((transaction) => new Date(transaction?.created)),
        ),
      );
  }

  public getTransactionAssignsByDate(
    month: string,
    refObjectId: number,
    bankAccountIds: number | number[] = [],
  ): Observable<TransactionAssign[]> {
    const accountIds = bankAccountIds as number[];
    const bankAccountId = accountIds?.length === 1 ? bankAccountIds[0] : undefined;
    return this.store.select(
      getFilteredTransaction({
        month,
        refObjectId,
        bankAccountId,
      }),
    );
  }

  public getMatchingsByFilters({ month, accountId, refObjectId }): Observable<Matching[]> {
    return this.store.select(getFilteredMatching, { month, accountId, refObjectId });
  }

  public deleteMatching(id: number, refObjectId: number): Observable<Matching> {
    return this.matchingApiService.deleteMatching(id);
  }

  public loadMatchings(): void {
    this.store.dispatch(EntityActions.MatchingsActions.LoadMatchings());
  }

  public clearMatchings(): void {
    this.store.dispatch(EntityActions.MatchingsActions.ClearMatchingsState());
  }

  public isMatchingsLoading(): Observable<boolean> {
    return this.store.select(getMatchingsIsLoading);
  }
}
