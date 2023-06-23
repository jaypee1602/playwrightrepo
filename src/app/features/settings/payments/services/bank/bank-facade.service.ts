import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as BankActions from '../../payments.actions';

@Injectable({
  providedIn: 'root',
})
export class BankFacadeService {
  constructor(private store: Store<State>) {}

  public getBankData(id: string | number): void {
    this.store.dispatch(BankActions.LoadBankData({ id }));
  }

  public refreshBankConnection(id: number): void {
    this.store.dispatch(BankActions.RefreshBankConnection({ id }));
  }

  public refreshAllBanksConnections(): void {
    this.store.dispatch(BankActions.RefreshAllBanksConnections());
  }
}
