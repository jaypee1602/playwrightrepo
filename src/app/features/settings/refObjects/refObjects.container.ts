import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {NodeTypeIds, RefObject} from '@app/core/models';
import {getRefObjectsTree, getRefObjectsAll} from '@app/core/entities';
import {RefObjActions} from '@app/core/entities/refObjects';
import {ApiService} from '@app/core/services';

@Component({
  selector: 'do-settings-refObjects-container',
  templateUrl: './refObjects.container.html',
  styleUrls: ['./refObjects.container.scss']
})
export class SettingsRefObjectsContainer implements OnInit {

  refObject$: Observable<RefObject>;
  chartData: any;

  // refObjectTypes = {
  //   nodeTypes: [ 'REF_PERSON', 'REF_ENTERPRISE', 'REF_ESTATE' ]
  // };

  refObjectTypes = [
    {label: 'Enterprise', id: NodeTypeIds.RefEnterprise},
    {label: 'Person', id: NodeTypeIds.RefPerson},
    {label: 'Estate', id: NodeTypeIds.RefEstate}
  ];

  refObjects: any;

  constructor(
    private store: Store<State>,
    private apiService: ApiService
  ) {
    this.refObject$ = this.store.select(getRefObjectsTree);
    this.store.select(getRefObjectsAll).subscribe(refList => {
      console.log('refList', refList);
      this.refObjects = refList;
      // this.refNodes = refList.map(a => (
      //   {id: `${a.id}`, label: a.note}
      // ));
      // const root = refList[0];
      // this.refLinks = refList.reduce((acc, node) => {
      //   acc = [...acc, ...this.getChildrenLinks(node)];
      //   return acc;
      // }, []);
      this.showGraph();
    });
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
    return ({id: `${refObject.id}`, label: refObject.name || `${refObject.firstName} ${refObject.lastName}`});
  }

  ngOnInit() {
    // this.apiService.getAllRefObjects().subscribe(data => {
    //     console.log('data', data);
    //   }
    // );
  }

  onSave(refObject) {
    console.log('onSave ', refObject);
    this.store.dispatch(RefObjActions.RefObjectsUpdate({refObject}));
  }

  addRefObject() {
    this.refObjects.push({
      nodeType: 'refEstate',
      id: null,
      nodeIdentifier: 'REF_ESTATE',
      parentIds: [],
      name: '',
    });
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

  onCreateRefObject(refObject) {
    this.store.dispatch(RefObjActions.CreateRefObject({refObject}));
  }

  onUpdateRefObject(refObject) {
    this.store.dispatch(RefObjActions.UpdateRefObject({refObject}));
  }

  onDeleteRefObject(refObject) {
    this.store.dispatch(RefObjActions.DeleteRefObject({id: refObject.id}));
  }
}
