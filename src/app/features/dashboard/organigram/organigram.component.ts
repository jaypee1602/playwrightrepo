import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {NodeTypeIds, RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getRefObjectsAll, getRefObjectsTree} from '@app/core/entities';
import {ChartComponent} from '@app/features/settings/refObjects/chart/chart.component';

@Component({
  selector: 'do-organigram',
  templateUrl: './organigram.component.html',
  styleUrls: ['./organigram.component.css']
})
export class OrganigramComponent implements OnInit {

  refObject$: Observable<RefObject>;
  public chartData: any;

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
