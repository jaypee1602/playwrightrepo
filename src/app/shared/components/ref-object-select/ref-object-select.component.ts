import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { RefObject } from '@app/shared/models';
import { FilterSelectNames } from '@app/shared/constants';

@UntilDestroy()
@Component({
  selector: 'do-ref-object-select',
  templateUrl: './ref-object-select.component.html',
})
export class RefObjectSelectComponent implements OnChanges {
  filterSelectNames = FilterSelectNames;

  _selectedId: number | number[];

  @Input() refObjects: RefObject[];

  isDisabled: boolean;

  @Input() set disabled(value: boolean) {
    if (this.formGroup) {
      if (value) {
        this.formGroup.controls.refObjectId.disable();
      } else {
        this.formGroup.controls.refObjectId.enable();
      }
    } else {
      this.isDisabled = value;
    }
  }

  @Input() set selectedId(selectedId: number | number[]) {
    this._selectedId = selectedId;
    if (this.formGroup) {
      this.formGroup.controls.refObjectId.setValue(selectedId);
    }
    if (selectedId) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.onSelectRefObject(this._selectedId), 10);
    }
  }

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.refObject) {
          this.select.open();
        }
      });
    }
  }

  @Input() isLoading: boolean;

  @Input() isEmptyValue: boolean;

  @Input() floatLabel: FloatLabelType;

  @Input() forceFloatLabel: boolean;

  @Input() multiple: boolean;

  @Input() title: string;

  @Input() formGroup: FormGroup;

  @Input() appearance: MatFormFieldAppearance;

  @Input() selectedIds: number[];

  @Input() filter: boolean;

  @Input() filterClass: boolean;

  @Output() selectRefObject = new EventEmitter<RefObject | RefObject[]>();

  @ViewChild('select') select;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.refObjects) {
      const { currentValue, previousValue } = changes.refObjects;
      if (currentValue?.length && JSON.stringify(currentValue) !== JSON.stringify(previousValue)) {
        const id = changes.selectedId ? changes.selectedId.currentValue : this.selectedId;
        if (id) {
          // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
          setTimeout(() => this.onSelectRefObject(id), 10);
        }
      }
    }
  }

  onSelectRefObject(refObjectId: number | number[]): void {
    const refObject = this.getSelectedRefObject(refObjectId);
    this.selectRefObject.emit(refObject);
  }

  getSelectedRefObject(refObjectId: number | number[]): RefObject | RefObject[] {
    if (this.multiple && Array.isArray(refObjectId)) {
      return this.refObjects.filter((item: RefObject) => refObjectId.indexOf(item.id) !== -1);
    }
    return this.refObjects.find((refObject) => refObject.id === refObjectId);
  }
}
