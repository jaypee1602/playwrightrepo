import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Subject} from 'rxjs';
import {FloatLabelType} from '@angular/material';
import {ConfirmDialogService} from '@app/core/services';
import {FilterSelectNames, RefObject} from '@app/core/models';

@Component({
  selector: 'do-ref-object-select',
  templateUrl: './ref-object-select.component.html',
  styleUrls: ['./ref-object-select.component.scss']
})
export class RefObjectSelectComponent implements OnInit {

  _selectedId: number | string;
  _refObjects: RefObject[] = [];
  filterSelectNames = FilterSelectNames;

  @Input() allowUnInited = false;

  @Input() set refObjects(refObjects: RefObject[]) {
    if (refObjects) {
      this._refObjects = refObjects;
      if (this._selectedId) {
        // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
        setTimeout(() => this.selectRefObject(this._selectedId), 10);
      }
    }
  }

  @Input() set selectedId(id: number | string) {
    this._selectedId = id;
    if (id) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.selectRefObject(this._selectedId), 10);
    }
  }

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges.subscribe(name => {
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


  constructor(private confirmDialogService: ConfirmDialogService) {
  }

  ngOnInit() {
  }

  openInfoDialog() {
    const dialogRef = this.confirmDialogService.info('Bezugsobjekt wird eingerichtet', 'Ok');
    dialogRef.subscribe(() => {});
  }

  selectRefObject(refObjectId) {
    const refObject = this.getSelectedRefObject(refObjectId);
    this.onSelectRefObject.emit(refObject);
  }

  getSelectedRefObject(refObjectId) {
    if (this.multiple) {
      return this._refObjects.filter(item => {
        return refObjectId.indexOf(item.id) !== -1;
      });
    } else {
      return this._refObjects.find(refObject => refObject.id === refObjectId);
    }
  }

}
