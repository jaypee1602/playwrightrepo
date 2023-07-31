import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { EntityActions } from '@app/store/entities';
import { State } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { getTransactionAssignsIsLoading } from '@app/store/entities/transactionAssigns';

@Injectable({
  providedIn: 'root',
})
export class TransactionAssignResolver implements Resolve<boolean> {
  constructor(private store: Store<State>) {}

  public resolve(): Observable<boolean> {
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
    return this.store.select(getTransactionAssignsIsLoading).pipe(take(1));
  }
}
