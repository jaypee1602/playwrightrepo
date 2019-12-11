import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {NodeTypeIds, RefObject} from '@app/core/models';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'do-ref-object',
  templateUrl: './ref-object.component.html',
  styleUrls: ['./ref-object.component.scss']
})
export class RefObjectComponent implements OnInit {

  formGroup: FormGroup;
  _refObject: any;
  _refObjects: any[];
  isCreated: boolean;
  isBooked: boolean;
  isAction = false;
  _isLoading: boolean;
  NodeTypeIds = NodeTypeIds;

  parentsList = [];
  childrenList = [];

  @Input() set isLoading(isLoading: boolean) {
    this._isLoading = isLoading;
    if (!this.formGroup) {
      return;
    }
    if (isLoading && this.isAction) {
      this.formGroup.disable();
    } else {
      this.formGroup.enable();
    }
  }

  get isLoading() {
    return this._isLoading;
  }

  @Input() refObjectTypes: any;

  @Input() set refObjects(refObjects: any) {
    if (refObjects) {
      this._refObjects = refObjects;
      this.getInitRefObjectsList();
    }
  }

  @Input() set refObject(refObject: any) {
    if (refObject) {
      this._refObject = refObject;
      this.isCreated = !!refObject.id;
      this.isBooked = !!(refObject.bookingIds && refObject.bookingIds.length);
      this.createInitialForm();
      this.updateForm(refObject);
      this.getInitRefObjectsList();
    }
  }

  @Output() onCreate = new EventEmitter<any>();
  @Output() onUpdate = new EventEmitter<any>();
  @Output() onDelete = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
  }

  getInitRefObjectsList() {
    if (this._refObject && this._refObjects) {
      this.parentsList = this._refObjects
        .filter(refObject => refObject.id !== this._refObject.id)
        .filter(refObject => refObject.nodeIdentifier !== NodeTypeIds.RefEstate);
      this.childrenList = this._refObjects
        .filter(refObject => refObject.id !== this._refObject.id)
        .filter(refObject => refObject.nodeIdentifier !== NodeTypeIds.RefEstate);
    }
  }

  createInitialForm() {
    this.formGroup = this.fb.group({
      id: [null],
      nodeType: [null],
      nodeIdentifier: [null, Validators.required],
      firstName: [null],
      lastName: [null],
      name: [null],
      parentIds: [null],
      childrenIds: [null]
    });
  }

  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

  updateForm(refObject) {
    this.formGroup.patchValue(refObject);
  }

  selectRefObjectType(NodeTypeId) {
    console.log('NodeTypeId', NodeTypeId);
    switch (NodeTypeId) {
      case NodeTypeIds.RefEnterprise:
        this.setValue('nodeType', 'refEnterprise');
        break;
      case NodeTypeIds.RefPerson:
        this.setValue('nodeType', 'refPerson');
        break;
      case NodeTypeIds.RefEstate:
        this.setValue('nodeType', 'refEstate');
        break;
    }
  }

  createRefObject() {
    this.isAction = true;
    const refObject = this.getRefObjectData();
    this.onCreate.emit(refObject);
  }

  updateRefObject() {
    this.isAction = true;
    const refObject = this.getRefObjectData();
    this.onUpdate.emit(refObject);
  }

  deleteRefObject() {
    this.isAction = true;
    const refObject = this.getRefObjectData();
    this.onDelete.emit(refObject);
  }

  getRefObjectData() {
    const {nodeIdentifier, firstName, lastName, name, parentIds, id, nodeType, childrenIds} = this.formGroup.value;
    const refObject = {nodeIdentifier, id, nodeType, childrenIds} as RefObject;
    if (nodeIdentifier === NodeTypeIds.RefPerson) {
      return {...refObject, parentIds, childrenIds, firstName, lastName};
    }
    return {...refObject, parentIds, childrenIds, name};
  }

}
