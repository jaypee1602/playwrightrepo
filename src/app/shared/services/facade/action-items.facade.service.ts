import { Injectable } from '@angular/core';
import { State } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { ActionItemsLoad, ActionItemsTriggerBankLogin } from '../../../store/action-items';

@Injectable({
  providedIn: 'root',
})
export class ActionItemsFacadeService {
  constructor(private store: Store<State>) {}

  public triggerBankLogin(actionItemId: number): void {
    this.store.dispatch(ActionItemsTriggerBankLogin({ actionItemId }));
  }

  public loadActionItems(): void {
    this.store.dispatch(ActionItemsLoad());
  }
}
