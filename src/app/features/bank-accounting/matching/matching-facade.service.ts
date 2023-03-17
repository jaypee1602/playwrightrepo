import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  EntityActions,
  getFilteredMatching,
  getMatchingsAll,
  getMatchingsIsLoading,
  getFilteredTransaction,
  getTransactionAssignsAll,
} from '@app/core/entities';
import { Matching, TransactionAssign } from '@app/core/models';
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
    differenceAction?;
  }): void {
    this.store.dispatch(EntityActions.MatchingsActions.CreateMatching(matching));
  }

  public updateMatching(matching: {
    paymentInstanceIds: number[];
    transactionIds: number[];
    matchingId: number;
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
    dateString: string,
    pRefObjectId: number,
    bankAccountIds = [],
  ): Observable<TransactionAssign[]> {
    const pBankAccountId = bankAccountIds?.length === 1 ? bankAccountIds[0] : undefined;
    return this.store.select(getFilteredTransaction, {
      month: dateString,
      refObjectId: pRefObjectId,
      bankAccountId: pBankAccountId,
    });
  }

  public getMatchingsByDate(dateString: string): Observable<Matching[]> {
    return this.store.select(getFilteredMatching, dateString);
  }

  public loadMatchings(): void {
    this.store.dispatch(EntityActions.MatchingsActions.LoadMatchings());
  }

  public isMatchingsLoading(): Observable<boolean> {
    return this.store.select(getMatchingsIsLoading);
  }
}
