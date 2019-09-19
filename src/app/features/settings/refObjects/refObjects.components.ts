import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {NodeTypeIds, RefObject} from '@app/core/models';
import {getRefObjectsTree, getRefObjectsAll} from '@app/core/entities';
import {RefObjActions} from '@app/core/entities/refObjects';

@Component({
  selector: 'do-refObjects',
  templateUrl: './refObjects.component.html',
  styleUrls: ['./refObjects.component.scss']
})
export class RefObjectsComponent implements OnInit {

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
    private store: Store<State>
  ) {
    this.refObject$ = this.store.select(getRefObjectsTree);
    this.store.select(getRefObjectsAll).subscribe(refList => {
      console.log('refList', refList);
      this.refObjects = refList;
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
    return ({id: `${refObject.id}`, label: refObject.name || `${refObject.firstName} ${refObject.lastName}`, type: refObject.nodeType});
  }

  ngOnInit() {
  }

  addRefObject() {
    this.refObjects.push({
      nodeType: 'refPerson',
      nodeIdentifier: 'REF_PERSON',
      parentIds: [],
      childrenIds: [],
      firstName: '',
      lastName: '',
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
