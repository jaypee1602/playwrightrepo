import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {RefObject} from '@app/core/models';
import {FormGroup} from '@angular/forms';
import {ConfirmDialogService} from '@app/core/services';

@Component({
  selector: 'do-ref-object-select',
  templateUrl: './ref-object-select.component.html',
  styleUrls: ['./ref-object-select.component.scss']
})
export class RefObjectSelectComponent implements OnInit {

  _selectedId: number | string;
  _refObjects: RefObject[] = [];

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

  @Input() isLoading: boolean;

  @Input() formGroup: FormGroup;

  @Output() onSelectRefObject = new EventEmitter<RefObject>();


  constructor(private confirmDialogService: ConfirmDialogService) {
  }

  ngOnInit() {
  }

  openInfoDialog() {
    const dialogRef = this.confirmDialogService.info('Bezugsobjekt wird eingerichtet', 'Ok');

    dialogRef.subscribe(({success, error}) => {
      console.log('ururu');

    });
  }

  selectRefObject(id) {
    const refObject = this._refObjects.find(refObj => refObj.id === id);
    this.onSelectRefObject.emit(refObject);
  }

}
