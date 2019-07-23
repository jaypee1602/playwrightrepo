import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {RefObject} from '@app/core/models';
import {getRefObjectsAll} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {RefObjectsState} from '@app/core/entities/refObjects';
import {Observable} from 'rxjs';

@Component({
  selector: 'do-ref-object-select-container',
  templateUrl: './ref-object-select.container.html'
})
export class RefObjectSelectContainer implements OnInit {

  refObjects$: Observable<RefObject[]>;

  @Input()
  selectedId: number;

  @Output()
  onSelectRefObject = new EventEmitter<RefObject>();

  constructor(private store: Store<RefObjectsState>) {
    this.refObjects$ = this.store.select(getRefObjectsAll);
  }

  ngOnInit() {
  }

}
