import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {NodeTypeIds, RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {Observable, Subject, Subscription} from 'rxjs';
import {FormBuilder, FormGroup} from '@angular/forms';
import {FloatLabelType} from '@angular/material';
import {getRefObjectsAll, getRefObjectsLoading} from '@app/core/entities';
import {RefObjectsState} from '@app/core/entities/refObjects';
import {StoreService} from '@app/core/services';
import {distinctUntilChanged} from 'rxjs/operators';

@Component({
  selector: 'do-ref-object-select-container',
  templateUrl: './ref-object-select.container.html'
})
export class RefObjectSelectContainer implements OnInit, OnDestroy {

  isLoading$: Observable<boolean>;
  _formGroup: FormGroup;
  _refObjects: RefObject[] = [];
  nodeType: NodeTypeIds;

  private subscription: Subscription = new Subscription();
  private storedRefObjectKey = 'lastUsedRefObjectId';

  @Input() allowUnInited = false;
  @Input() selectedId: number | string;
  @Input() floatLabel: FloatLabelType;
  @Input() isEmptyValue: boolean;
  @Input() multiple: boolean;
  @Input() title: string;
  @Input() openChanges: Subject<any>;
  @Input() autoSelectLastUsed: boolean;
  @Input() disabled: boolean;

  @Output() onSelectRefObject = new EventEmitter<RefObject>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set filterRefObjectType(nodeType: NodeTypeIds) {
    this.nodeType = nodeType;
    this.filterRefObjectsByType();
  }

  constructor(
    private store: Store<RefObjectsState>,
    private storeService: StoreService,
    private fb: FormBuilder
  ) {
    // compare with distinctUntilChanged to avoid double calls
    const refObjectsSubscription = this.store.select(getRefObjectsAll)
      .pipe(distinctUntilChanged((prev, curr) => prev.length === curr.length))
      .subscribe(refObjects => {
        this._refObjects = refObjects;
        this.filterRefObjectsByType();
        this.tryToDetectLastSelected();
      });

    this.subscription.add(refObjectsSubscription);
    this.isLoading$ = this.store.select(getRefObjectsLoading);
    this._formGroup = this.fb.group({
      refObjectId: ['']
    });
  }

  ngOnInit() {
    this.tryToDetectLastSelected();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  filterRefObjectsByType() {
    if (this.nodeType && this._refObjects && this._refObjects.length) {
      this._refObjects = this._refObjects.filter(item => item.nodeType !== this.nodeType);
    }
  }

  handleSelectRefObject(event) {
    if (this.autoSelectLastUsed) {
      this.storeService.persist(this.storedRefObjectKey, event.id);
    }

    this.onSelectRefObject.emit(event);
  }

  private tryToDetectLastSelected() {
    if (this.autoSelectLastUsed && this._refObjects) {
      const lastId: number = +this.storeService.getPersisted(this.storedRefObjectKey);
      const lastRefObject = this._refObjects.find(refObject => refObject.id === lastId);

      if (lastRefObject) {
        setTimeout(() => {
          this.selectedId = lastRefObject.id;
          this.onSelectRefObject.emit(lastRefObject);
        }, 20);
      }
    }
  }

}
