import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Subject} from 'rxjs';
import {FloatLabelType} from '@angular/material';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import Debounce from 'debounce-decorator';
import {RefObject} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';

@UntilDestroy()
@Component({
  selector: 'do-ref-object-select',
  templateUrl: './ref-object-select.component.html'
})
export class RefObjectSelectComponent implements OnInit, OnChanges {

  filterSelectNames = FilterSelectNames;
  _selectedId: number | string;

  @Input() refObjects: RefObject[];

  @Input() set disabled(value) {
    if (this.formGroup) {
      if (value) {
        this.formGroup.controls.refObjectId.disable();
      } else {
        this.formGroup.controls.refObjectId.enable();
      }
    }
  }

  @Input() set selectedId(selectedId: number | string) {
    this._selectedId = selectedId;
    if (selectedId) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.selectRefObject(this._selectedId), 10);
    }
  }

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges
        .pipe(untilDestroyed(this))
        .subscribe(name => {
          if (name === this.filterSelectNames.refObject) {
            this.select.open();
          }
        });
    }
  }

  @Input() isLoading: boolean;
  @Input() isEmptyValue: boolean;
  @Input() floatLabel: FloatLabelType;
  @Input() multiple: boolean;
  @Input() title: string;
  @Input() formGroup: FormGroup;

  @Output() onSelectRefObject = new EventEmitter<RefObject | RefObject[]>();

  @ViewChild('select', {static: false}) select;


  constructor() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.refObjects) {
      const {currentValue, previousValue} = changes.refObjects;
      if (currentValue && currentValue.length && JSON.stringify(currentValue) !== JSON.stringify(previousValue)) {
        const id = changes.selectedId ? changes.selectedId.currentValue : this.selectedId;
        if (id) {
          // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
          setTimeout(() => this.selectRefObject(id), 10);
        }
      }
    }
  }

  ngOnInit() {
  }

  @Debounce(20) // selectionChange called twice
  selectRefObject(refObjectId) {
    const refObject = this.getSelectedRefObject(refObjectId);
    this.onSelectRefObject.emit(refObject);
  }

  getSelectedRefObject(refObjectId) {
    if (this.multiple) {
      return this.refObjects.filter(item => {
        return refObjectId.indexOf(item.id) !== -1;
      });
    } else {
      return this.refObjects.find(refObject => refObject.id === refObjectId);
    }
  }

}
