import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {newRefObject, NodeTypeIds} from '@app/core/models';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';


@Component({
  selector: 'do-ref-object',
  templateUrl: './ref-object.component.html',
  styleUrls: ['./ref-object.component.scss']
})
export class RefObjectComponent implements OnInit {

  formGroup: FormGroup;
  _refObject: any;
  _refObjects;
  isCreated: boolean;
  NodeTypeIds = NodeTypeIds;

  parentsList = [];
  childrenList = [];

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
      this.parentsList = this._refObjects.filter(refObject => refObject.id !== this._refObject.id);
      this.childrenList = this._refObjects.filter(refObject => refObject.id !== this._refObject.id);
    }
  }

  createInitialForm() {
    this.formGroup = this.fb.group({
      nodeIdentifier: [null, Validators.required],
      firstName: [null],
      lastName: [null],
      name: [null],
      parentIds: [null],
      childrenIds: [null]
    });
  }

  updateForm(refObject) {
    this.formGroup.patchValue(refObject);
  }

  selectRefObjectType(id) {
    console.log('id', id);
  }

  createInfoUnit() {
    const refObject = this.getRefObjectData();
    this.onCreate.emit(refObject);
    console.log('refObject', refObject);
  }

  updateInfoUnit() {
    const refObject = this.getRefObjectData();
    this.onUpdate.emit(refObject);
    console.log('refObject', refObject);
  }

  deleteInfoUnit() {
    const refObject = this.getRefObjectData();
    this.onDelete.emit(refObject);
    console.log('refObject', refObject);
  }

  getRefObjectData() {
    const {nodeIdentifier, firstName, lastName, name, parentIds} = this.formGroup.value;
    const refObject = {nodeIdentifier} as newRefObject;
    if (nodeIdentifier === NodeTypeIds.RefPerson) {
      return {...refObject, parentIds, firstName, lastName};
    }
    return {...refObject, parentIds, name};
  }

  selectParents(ids) {
    console.log('parent ids', ids);
    // this.getInitRefObjectsList();
    //
    // const selectedRefObjects = this._refObjects.filter(el => {
    //   return ids.indexOf(el.id) !== -1;
    // });
    // console.log('selectedRefObjects', selectedRefObjects);
    //
    // const notAllowedRefObjects = [];
    // selectedRefObjects.forEach(item => notAllowedRefObjects.push(...item.parentIds, ...item.childrenIds));
    // console.log('notAllowedRefObjects', notAllowedRefObjects);
    //
    // this.parentsList = this.parentsList.filter(el => {
    //   return notAllowedRefObjects.indexOf(el.id) === -1;
    // });
    // console.log('this.parentsList', this.parentsList);
  }

  selectChildren(ids) {
    console.log('children ids', ids);
  }

}
