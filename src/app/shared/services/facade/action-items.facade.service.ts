import { Injectable } from '@angular/core';
import { State } from '@app/shared/models';
import { ActionItem } from '@app/shared/models/actionItems.model';
import { selectActionItems } from '@app/store/action-items/action-items.selectors';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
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

  public selectActionItems(): Observable<ActionItem[]> {
    return this.store.select(selectActionItems);
  }
}
