import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NodeTypeIds, RefObject } from '@app/core/models';
import { Subject } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FloatLabelType } from '@angular/material/form-field';
import { StoreService, RefObjectService } from '@app/core/services';
import { distinctUntilChanged } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-ref-object-select-container',
  templateUrl: './ref-object-select.container.html',
})
export class RefObjectSelectContainer implements OnInit {
  _formGroup: FormGroup;

  _refObjects: RefObject[] = [];

  nodeType: NodeTypeIds;

  private storedRefObjectKey = 'lastUsedRefObjectId';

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
    private storeService: StoreService,
    private fb: FormBuilder,
    public refObjectService: RefObjectService,
  ) {
    // compare with distinctUntilChanged to avoid double calls
    this.refObjectService.refObjects$
      .pipe(
        untilDestroyed(this),
        distinctUntilChanged((prev, curr) => prev.length === curr.length),
      )
      .subscribe((refObjects) => {
        this._refObjects = refObjects;
        this.filterRefObjectsByType();
        this.tryToDetectSelected();
      });

    this._formGroup = this.fb.group({
      refObjectId: [''],
    });
  }

  ngOnInit() {
    this.tryToDetectSelected();
  }

  filterRefObjectsByType() {
    if (this.nodeType && this._refObjects && this._refObjects.length) {
      this._refObjects = this._refObjects.filter(
        (item) => item.nodeType !== this.nodeType,
      );
    }
  }

  handleSelectRefObject(event) {
    if (this.autoSelectLastUsed) {
      this.storeService.persist(this.storedRefObjectKey, event.id);
    }

    this.onSelectRefObject.emit(event);
  }

  private tryToDetectSelected() {
    // reselect persisted if i auto select mode or select provided refObject matching selectedId
    if (this._refObjects && (this.autoSelectLastUsed || this.selectedId)) {
      const targetId: number = this.selectedId
        ? +this.selectedId
        : +this.storeService.getPersisted(this.storedRefObjectKey);
      const targetRefObject = this._refObjects.find(
        (refObject) => refObject.id === targetId,
      );

      if (targetRefObject) {
        setTimeout(() => {
          this.selectedId = targetRefObject.id;
          this._formGroup.patchValue({ refObjectId: targetRefObject.id });
          // no need to emit select event if selected id already provided
          if (!this.selectedId) {
            this.onSelectRefObject.emit(targetRefObject);
          }
        }, 20);
      }
    }
  }
}
