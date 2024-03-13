import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/shared/models';
import { Observable } from 'rxjs';
import { EntityActions } from '@app/store/entities';
import { getTransactionAssignsIsLoading } from '@app/store/entities/transactionAssigns';

@Injectable({
  providedIn: 'root',
})
export class TransactionFacadeService {
  constructor(private store: Store<State>) {}

  public loadTransactionAssigns(): void {
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
  }

  public isTransactionAssignsLoading(): Observable<boolean> {
    return this.store.select(getTransactionAssignsIsLoading);
  }
}
