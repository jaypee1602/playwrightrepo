import {Component, OnDestroy, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {NodeTypeIds, RefObject} from '@app/core/models';
import {getRefObjectsTree, getRefObjectsAll, getRefObjectsLoading} from '@app/core/entities';
import {RefObjActions} from '@app/core/entities/refObjects';
import {ApiService, ConfirmDialogService} from '@app/core/services';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'do-refObjects',
  templateUrl: './refObjects.component.html',
  styleUrls: ['./refObjects.component.scss']
})
export class RefObjectsComponent implements OnInit, OnDestroy {

  refObject$: Observable<RefObject>;
  isLoading$: Observable<boolean>;
  chartData: any;

  formGroup: FormGroup;
  NodeTypeIds = NodeTypeIds;
  initForm$ = new BehaviorSubject<any>({});
  isAction = false;

  refObjectTypes = [
    {label: 'Enterprise', id: NodeTypeIds.RefEnterprise},
    {label: 'Person', id: NodeTypeIds.RefPerson},
    {label: 'Estate', id: NodeTypeIds.RefEstate}
  ];

  refObjects: RefObject[];
  refObjectsForSave: RefObject[] = [];

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private fb: FormBuilder,
    private apiService: ApiService
  ) {

    this.formGroup = this.fb.group({
      refObjects: this.fb.array([])
    });

    this.refObject$ = this.store.select(getRefObjectsTree);
    this.isLoading$ = this.store.select(getRefObjectsLoading);
    this.store.select(getRefObjectsAll).subscribe(refList => {
      this.refObjects = refList;
      this.showGraph();
      this.setRefObjects(this.refObjects);
    });
  }

  ngOnInit() {
    this.formGroup.valueChanges.subscribe(value => {
      if (this.formGroup.dirty) {
        this.getFormsDiff(value);
      }
    });
  }

  get formData() {
    return this.formGroup.get('refObjects') as FormArray;
  }

  getRefObjectGroup(index): FormGroup {
    return this.formData.controls[index] as FormGroup;
  }

  getFormsDiff(value) {
    const currFormRefObjects = value.refObjects || [];
    const initFormRefObjects = this.initForm$.getValue().refObjects && this.initForm$.getValue().refObjects.length ?
      this.initForm$.getValue().refObjects : [];

    this.refObjectsForSave = currFormRefObjects.filter((item, index) => {
      if (JSON.stringify(item) !== JSON.stringify(initFormRefObjects[index])) {
        return item;
      }
    });
  }

  get refObjectFormItem() {
    return this.fb.group({
      id: [null],
      nodeType: [null],
      nodeIdentifier: [null, Validators.required],
      firstName: [null],
      lastName: [null],
      name: [null, Validators.required],
      parentIds: [null],
    });
  }

  getInitRefObjectsList(id) {
    if (this.refObjects) {
      return this.refObjects
        .filter(refObject => refObject.id !== id)
        .filter(refObject => refObject.nodeIdentifier !== NodeTypeIds.RefEstate);
    }
  }

  addRefObjectFormItem() {
    this.formData.push(this.refObjectFormItem);
  }

  setValue(key, value, index) {
    (this.formGroup.controls.refObjects as FormArray).at(index).patchValue({[key]: value});
  }

  getName(refObject) {
    return refObject.name || (refObject.firstName + ' ' + (refObject.lastName ? refObject.lastName : ''));
  }


  selectRefObjectType(NodeTypeId, index) {
    switch (NodeTypeId) {
      case NodeTypeIds.RefEnterprise:
        this.setValue('nodeType', 'refEnterprise', index);
        break;
      case NodeTypeIds.RefPerson:
        this.setValue('nodeType', 'refPerson', index);
        break;
      case NodeTypeIds.RefEstate:
        this.setValue('nodeType', 'refEstate', index);
        break;
    }
    const nodeIdentifier = this.getRefObjectGroup(index).controls.nodeIdentifier.value;
    this.setValidators(nodeIdentifier, index);
  }

  setRefObjects(refObjects) {
    if (!(refObjects && refObjects.length)) {
      this.formData.controls = [];
      return;
    }
    this.formData.controls = [];
    this.formGroup.markAsPristine();
    refObjects.forEach((item, index) => {
      this.formData.push(this.refObjectFormItem);
      this.setValidators(item.nodeIdentifier, index);
      this.formData.at(index).patchValue({
        id: item.id,
        nodeType: item.nodeType,
        nodeIdentifier: item.nodeIdentifier,
        parentIds: item.parentIds,
        firstName: item.firstName,
        lastName: item.lastName,
        name: item.name
      });
    });
    this.initForm$.next(this.formGroup.value);
  }

  setValidators(nodeIdentifier, index) {
    if (nodeIdentifier === NodeTypeIds.RefPerson) {
      this.getRefObjectGroup(index).controls.firstName.setValidators([Validators.required]);
      this.getRefObjectGroup(index).controls.name.setValidators(null);
    } else {
      this.getRefObjectGroup(index).controls.firstName.setValidators(null);
      this.getRefObjectGroup(index).controls.name.setValidators([Validators.required]);
    }
    this.getRefObjectGroup(index).controls.firstName.updateValueAndValidity();
    this.getRefObjectGroup(index).controls.name.updateValueAndValidity();
  }

  saveRefObjects() {
    this.isAction = true;
    this.apiService.saveBatchRefObjects(this.refObjectsForSave).subscribe(refObjects => {
      this.isAction = false;
      if (refObjects && refObjects.length) {
        this.store.dispatch(RefObjActions.RefObjLoadAfterBatchSaving());
      }
    });
  }

  deleteRefObjectFormItem(refObject, index) {
    if (refObject.controls.id && refObject.controls.id.value) {
      this.onDeleteRefObject(refObject.value);
    } else {
      this.formData.removeAt(index);
    }
  }

  onDeleteRefObject(refObject) {
    const dialogSubscription = this.confirmDialogService
      .open('Wollen Sie das Bezugsobjekte wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(RefObjActions.DeleteRefObject({id: refObject.id}));
        }
      });
    this.subscription.add(dialogSubscription);
  }

  showGraph() {
    let links = [];
    const nodes = [];

    this.refObjects.forEach((refObject: any) => {
      nodes.push(this.getNodes(refObject));
      if (refObject.childrenIds && refObject.childrenIds.length) {
        links = [...links, ...this.getLinks(refObject)];
      }
    });

    this.chartData = {
      nodes,
      links
    };
  }

  getLinks(refObject) {
    return refObject.childrenIds.map(item => (
      {
        id: 'id' + refObject.id + item,
        source: '' + refObject.id,
        target: '' + item,
      }
    ));
  }

  getNodes(refObject) {
    return ({
      id: `${refObject.id}`,
      label: refObject.name || `${refObject.firstName} ${refObject.lastName ? refObject.lastName : ''}`,
      type: refObject.nodeType
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
