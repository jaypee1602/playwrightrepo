import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NodeTypeIds, RefObject } from '@app/shared/models';
import { Subject } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { LocalStoreService, RefObjectService, ConfirmDialogService } from '@app/shared/services/local';
import { distinctUntilChanged } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { STORED_REFOBJECT_KEY } from '@app/shared/constants/store.constants';

@UntilDestroy()
@Component({
  selector: 'do-ref-object-select-container',
  templateUrl: './ref-object-select.container.html',
})
export class RefObjectSelectContainer implements OnInit {
  _formGroup: FormGroup;

  _refObjects: RefObject[] = [];

  nodeType: NodeTypeIds;

  private storedRefObjectKey = STORED_REFOBJECT_KEY;

  public _selectedId: number;

  @Input() set selectedId(selectedId: number) {
    this._selectedId = selectedId;
    this.tryToDetectSelected();
  }

  @Input() selectedIds: number[];

  @Input() filter = false;

  @Input() floatLabel: FloatLabelType;

  @Input() forceFloatLabel: boolean;

  @Input() isEmptyValue: boolean;

  @Input() confirmationIsRequired = false;

  @Input() confirmationLabel = '';

  @Input() multiple: boolean;

  @Input() title: string;

  @Input() openChanges: Subject<string>;

  @Input() autoSelectLastUsed: boolean;

  @Input() disabled: boolean;

  @Input() appearance: MatFormFieldAppearance;

  @Output() selectRefObject = new EventEmitter<RefObject>();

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
    private storeService: LocalStoreService,
    private fb: FormBuilder,
    public refObjectService: RefObjectService,
    public confirmDialogService: ConfirmDialogService,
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

  ngOnInit(): void {
    this.tryToDetectSelected();
  }

  filterRefObjectsByType(): void {
    if (this.nodeType && this._refObjects && this._refObjects.length) {
      this._refObjects = this._refObjects.filter((item) => item.nodeType !== this.nodeType);
    }
  }

  onSelectRefObject(event: RefObject): void {
    if (this.autoSelectLastUsed) {
      this.storeService.persist(this.storedRefObjectKey, event.id);
    }

    this.selectRefObject.emit(event);
  }

  async handleSelectRefObject(data: RefObject | RefObject[]): Promise<void> {
    // no confirmation modal support for 'multiple' mode
    if (this.multiple) {
      const refObjects = data as RefObject;
      this.onSelectRefObject(refObjects);
      return;
    }
    const refObject = data as RefObject;

    if (refObject && refObject.id !== this._selectedId) {
      if (this.confirmationIsRequired) {
        const result = await this.confirmDialogService.open(this.confirmationLabel).toPromise();
        if (result) {
          this.onSelectRefObject(refObject);
        } else {
          const oldId = this._selectedId;
          this.setRefObjectId(null);
          setTimeout(() => {
            this.setRefObjectId(oldId);
          }, 0);
        }
      } else {
        this.setRefObjectId(refObject.id);
        this.onSelectRefObject(refObject);
      }
    }
    if (!refObject) {
      this.setRefObjectId(null);
      this.onSelectRefObject(null);
    }
  }

  private setRefObjectId(refObjectId: number) {
    if (refObjectId !== this._selectedId) {
      this._selectedId = refObjectId;
      this._formGroup.patchValue({ refObjectId });
    }
  }

  private tryToDetectSelected() {
    // reselect persisted if i auto select mode or select provided refObject matching selectedId
    if (this._refObjects && (this.autoSelectLastUsed || this._selectedId)) {
      console.log('try to detect selected', this._selectedId);
      const targetId: number = this._selectedId
        ? +this._selectedId
        : +this.storeService.getPersisted(this.storedRefObjectKey);
      const targetRefObject = this._refObjects.find((refObject) => refObject.id === targetId);

      if (targetRefObject) {
        setTimeout(() => {
          this.setRefObjectId(targetRefObject.id);
          // no need to emit select event if selected id already provided
          this.selectRefObject.emit(targetRefObject);
        }, 20);
      } else {
        this.selectDefaultRefObject();
      }
    }
  }

  private selectDefaultRefObject(): void {
    if (!this._refObjects?.length) return;
    const defaultRefObject = this._refObjects?.[0];
    this.setRefObjectId(defaultRefObject?.id);
    this.storeService.persist(this.storedRefObjectKey, defaultRefObject?.id);
    this.selectRefObject.emit(defaultRefObject);
  }
}
