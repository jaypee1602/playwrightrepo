import {Component, OnInit} from '@angular/core';
import {RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getRefObjectsAll} from '@app/core/entities';

@Component({
  selector: 'do-organigram',
  templateUrl: './organigram.component.html',
  styleUrls: ['./organigram.component.scss']
})
export class OrganigramComponent implements OnInit {

  chartData: any;
  refObjects: RefObject[];

  constructor(
    private store: Store<State>
  ) {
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
    return ({
      id: `${refObject.id}`,
      label: refObject.name || `${refObject.firstName}${refObject.lastName ? ' ' + refObject.lastName : ''}`,
      type: refObject.nodeType
    });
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
