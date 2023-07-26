import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/store';
import {
  EntityActions,
  getFilteredMatching,
  getMatchingsAll,
  getMatchingsIsLoading,
  getFilteredTransaction,
  getTransactionAssignsAll,
} from '@app/store/entities';
import { Matching, TransactionAssign } from '@app/shared/models';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MatchingFacadeService {
  constructor(private store: Store<State>) {}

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

  public getMatchigsCreateDate(): Observable<Date[]> {
    return this.store
      .select(getMatchingsAll)
      .pipe(map((matchings: Matching[]) => matchings?.map((matching) => new Date(matching?.created))));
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
    console.warn('yes');
    return this.store.select(getFilteredTransaction, {
      month,
      refObjectId,
      bankAccountId,
    });
  }

  public getMatchingsByFilters({ month, accountId, refObjectId }): Observable<Matching[]> {
    return this.store.select(getFilteredMatching, { month, accountId, refObjectId });
  }

  public deleteMatching(id: number, refObjectId: number): void {
    this.store.dispatch(EntityActions.MatchingsActions.DeleteMatching({ id, refObjectId }));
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
