import {Component, EventEmitter, OnInit, Output, OnDestroy} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from './task-manager.actions';
import {getInfoUnits, getInfoUnitsIsLoading} from './task-manager.selectors';
import {Observable, Subscription} from 'rxjs';
import {InformationUnit} from '@app/core/models';

@Component({
  selector: 'do-task-manager',
  templateUrl: './task-manager.component.html',
  styleUrls: ['./task-manager.component.scss']
})
export class TaskManagerComponent implements OnInit, OnDestroy {
  isLoading$: Observable<boolean>;
  private subscription: Subscription = new Subscription();

  count = {
    vorerfassung: 0,
    detailerfassung: 0,
    freigabe: 0
  };

  @Output() onRemoveWidget = new EventEmitter();

  constructor(
    private store: Store<State>
  ) {
    this.store.dispatch(actions.loadInformationUnits());
    this.isLoading$ = this.store.select(getInfoUnitsIsLoading);

    const infoUnitsSubscription = this.store.select(getInfoUnits)
      .subscribe((infoUnits: InformationUnit[]) => {
        if (infoUnits && infoUnits.length) {
          this.count = infoUnits.reduce((acc, {status}) => {
            if (status <= 150) {
              acc.vorerfassung += 1;
            } else if (status <= 200) {
              acc.detailerfassung += 1;
            } else if (status <= 600) {
              acc.freigabe += 1;
            }
            return acc;
          }, {
            vorerfassung: 0,
            detailerfassung: 0,
            freigabe: 0
          });
        }
      });
    this.subscription.add(infoUnitsSubscription);
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
