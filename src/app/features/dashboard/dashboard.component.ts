import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getRefObjectsAll, getRefObjectsTree} from '@app/core/entities';

@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  refObject$: Observable<RefObject>;
  chartData: any;
  refObjects: any;

  constructor(
    private store: Store<State>
  ) {
    this.refObject$ = this.store.select(getRefObjectsTree);
    this.store.select(getRefObjectsAll).subscribe(refList => {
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
    return ({id: `${refObject.id}`, label: refObject.name || `${refObject.firstName} ${refObject.lastName}`});
  }

  ngOnInit() {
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
}
