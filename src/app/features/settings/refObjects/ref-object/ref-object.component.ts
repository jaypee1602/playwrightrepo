import {Component, Input, OnInit} from '@angular/core';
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
  notAllowedRefObjects = [];

  parentsList = [];


  childrenList = [
    1, 2, 3, 4, 5, 6, 7, 8
  ];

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

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
  }

  getInitRefObjectsList() {
    if (this._refObject && this._refObjects) {
      this.parentsList = this._refObjects.filter(refObject => refObject.id !== this._refObject.id);
    }
  }

  createInitialForm() {
    this.formGroup = this.fb.group({
      nodeIdentifier: [null, Validators.required],
      firstName: [null],
      lastName: [null],
      name: [null],
      parentIds: [null]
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
    console.log('refObject', refObject);
  }

  updateInfoUnit() {
    const refObject = this.getRefObjectData();
    console.log('refObject', refObject);
  }

  deleteInfoUnit() {
    const refObject = this.getRefObjectData();
    console.log('refObject', refObject);
  }

  getRefObjectData() {
    const {nodeIdentifier, firstName, lastName, name} = this.formGroup.value;
    const refObject = {nodeIdentifier} as newRefObject;
    if (nodeIdentifier === NodeTypeIds.RefPerson) {
      return {...refObject, firstName, lastName};
    }
    return {...refObject, name};
  }

  selectRefObject(ids) {
    console.log('ids', ids);
    this.getInitRefObjectsList();

    const selectedRefObjects = this._refObjects.filter(el => {
      return ids.indexOf(el.id) !== -1;
    });
    console.log('selectedRefObjects', selectedRefObjects);

    const notAllowedRefObjects = [];
    selectedRefObjects.forEach(item => notAllowedRefObjects.push(...item.parentIds, ...item.childrenIds));
    console.log('notAllowedRefObjects', notAllowedRefObjects);

    this.parentsList = this.parentsList.filter(el => {
      return notAllowedRefObjects.indexOf(el.id) === -1;
    });
    console.log('this.parentsList', this.parentsList);
  }

  // selectRefObject(ids) {
  //   console.log('ids', ids);
  //   this.getInitRefObjectsList();
  //
  //
  //   // const notAllowedRefObjects = [];
  //   const selectedRefObjects = this._refObjects.filter(el => {
  //     return ids.indexOf(el.id) !== -1;
  //   });
  //   console.log('selectedRefObjects', selectedRefObjects);
  //
  //   this.filterRefObjects(selectedRefObjects);
  //
  //
  //   console.log('notAllowedRefObjects', this.notAllowedRefObjects);
  //
  //
  //   this.parentsList = this.parentsList.filter(el => {
  //     return this.notAllowedRefObjects.indexOf(el.id) === -1;
  //   });
  //   console.log('this.parentsList', this.parentsList);
  // }
  //
  // filterRefObjects(selectedRefObjects) {
  //   selectedRefObjects.forEach(item => {
  //     this.notAllowedRefObjects.push(...item.parentIds, ...item.childrenIds);
  //     console.log('item.childrenIds', item.childrenIds);
  //     if (item.childrenIds.length || item.parentIds.length) {
  //       const refObjIds = [...item.childrenIds, ...item.parentIds];
  //       console.log('refObjIds', refObjIds);
  //       const aa = this._refObjects.filter(el => {
  //         return refObjIds.indexOf(el.id) !== -1;
  //       });
  //       console.log('aa', aa);
  //       this.filterRefObjects(aa);
  //     }
  //   });
  // }

}
