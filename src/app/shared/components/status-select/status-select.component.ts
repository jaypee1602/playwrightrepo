import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { STATUSES_LIST, FilterSelectNames } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-status-select',
  templateUrl: './status-select.component.html',
})
export class StatusSelectComponent {
  filterSelectNames = FilterSelectNames;

  statuses = STATUSES_LIST;

  @ViewChild('select') select;

  @Input() selectedStatusIds: number[];

  @Input() set workflow(isWorkflow: boolean) {
    if (isWorkflow && this.statuses.length === 5) {
      this.statuses.splice(-1);
    }
  }

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.status) {
          this.select.open();
        }
      });
    }
  }

  @Output() selectStatuses = new EventEmitter();

  onSelectStatuses(ids: string[]): void {
    const statuses = ids.map((id) => this.statuses.find((item) => item.id === id));
    this.selectStatuses.emit(statuses);
  }
}
