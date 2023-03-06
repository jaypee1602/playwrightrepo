import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { EntityActions, getTransactionAssignsIsLoading } from '@app/core/entities';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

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
