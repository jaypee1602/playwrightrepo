import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {Subject, Subscription} from 'rxjs';
import {FilterSelectNames, User} from '@app/core/models';

@Component({
  selector: 'do-status-select',
  templateUrl: './status-select.component.html'
})
export class StatusSelectComponent implements OnInit, OnDestroy {

  filterSelectNames = FilterSelectNames;
  statuses = [
    {id: 50, name: 'status_00'},
    {id: 150, name: 'status_01'},
    {id: 200, name: 'status_02'},
    {id: 599, name: 'status_03'},
    {id: 600, name: 'status_04'}
  ];

  private subscription: Subscription = new Subscription();

  @ViewChild('select', {static: false}) select;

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
