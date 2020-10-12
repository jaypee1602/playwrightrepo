import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {Subject, Subscription} from 'rxjs';
import {User} from '@app/core/models';
import {STATUSES_LIST, FilterSelectNames} from '@app/constants';

@Component({
  selector: 'do-status-select',
  templateUrl: './status-select.component.html'
})
export class StatusSelectComponent implements OnInit, OnDestroy {

  filterSelectNames = FilterSelectNames;
  statuses = STATUSES_LIST;

  private subscription: Subscription = new Subscription();

  @ViewChild('select', {static: false}) select;

  @Input() selectedStatusIds: number[];

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      const nameSubscription = openChanges.subscribe(name => {
        if (name === this.filterSelectNames.status) {
          this.select.open();
        }
      });
      this.subscription.add(nameSubscription);
    }
  }

  @Output() onSelectStatuses = new EventEmitter<User>();

  constructor() {
  }

  ngOnInit() {
  }

  selectStatuses(ids) {
    const statuses = ids.map(id => this.statuses.find(item => item.id === id));
    this.onSelectStatuses.emit(statuses);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
