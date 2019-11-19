import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {RefObject} from '@app/core/models';
import {getRefObjectsAll, getRefObjectsLoading} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {RefObjectsState} from '@app/core/entities/refObjects';
import {Observable} from 'rxjs';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'do-ref-object-select-container',
  templateUrl: './ref-object-select.container.html'
})
export class RefObjectSelectContainer implements OnInit {

  refObjects$: Observable<RefObject[]>;
  isLoading$: Observable<boolean>;
  _formGroup: FormGroup;
  @Input() allowUnInited = false;

  @Input() selectedId: number | string;

  @Output() onSelectRefObject = new EventEmitter<RefObject>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  constructor(
    private store: Store<RefObjectsState>,
    private fb: FormBuilder
  ) {
    this.refObjects$ = this.store.select(getRefObjectsAll);
    this.isLoading$ = this.store.select(getRefObjectsLoading);
    this._formGroup = this.fb.group({
      refObjectId: ['']
    });
  }

  ngOnInit() {
  }

}
