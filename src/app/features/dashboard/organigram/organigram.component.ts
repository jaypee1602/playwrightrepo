import { RefObjectService } from './../../../core/services/ref-object.service';
import {Component, OnInit} from '@angular/core';
import {RefObject} from '@app/core/models';

@Component({
  selector: 'do-organigram',
  templateUrl: './organigram.component.html',
  styleUrls: ['./organigram.component.scss']
})
export class OrganigramComponent implements OnInit {

  chartData: any;
  refObjects: RefObject[];

  constructor(
    private refObjectService: RefObjectService
  ) {
    this.refObjects = this.refObjectService.refObjects;
    this.showGraph();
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
