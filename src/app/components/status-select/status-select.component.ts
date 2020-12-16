import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {Subject} from 'rxjs';
import {User} from '@app/core/models';
import {STATUSES_LIST, FilterSelectNames} from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-status-select',
  templateUrl: './status-select.component.html'
})
export class StatusSelectComponent implements OnInit {

  filterSelectNames = FilterSelectNames;
  statuses = STATUSES_LIST;


  @ViewChild('select', {static: false}) select;

  @Input() selectedStatusIds: number[];

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges
        .pipe(untilDestroyed(this))
        .subscribe(name => {
          if (name === this.filterSelectNames.status) {
            this.select.open();
          }
        });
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

}
