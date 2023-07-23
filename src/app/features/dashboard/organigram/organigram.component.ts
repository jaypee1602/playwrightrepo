import { RefObjectService } from '@app/shared/services/local';
import { Component } from '@angular/core';
import { RefObject, RefObjectsChart } from '@app/shared/models';

@Component({
  selector: 'do-organigram',
  templateUrl: './organigram.component.html',
  styleUrls: ['./organigram.component.scss'],
})
export class OrganigramComponent {
  chartData: RefObjectsChart;

  refObjects: RefObject[];

  constructor(private refObjectService: RefObjectService) {
    this.refObjects = this.refObjectService.refObjects;
    this.showGraph();
  }

  getLinks(refObject: RefObject): { id: string; source: string; target: string }[] {
    return refObject.childrenIds.map((item) => ({
      id: `id${refObject.id}${item}`,
      source: `${refObject.id}`,
      target: `${item}`,
    }));
  }

  getNodes(refObject: RefObject): { id: string; label: string; type: string } {
    const { id, nodeType } = refObject;
    const label =
      refObject.name || `${refObject.firstName}${refObject.lastName ? ` ${refObject.lastName}` : ''}`;
    return { id: id.toString(), label, type: nodeType };
  }

  showGraph(): void {
    let links = [];
    const nodes = [];

    this.refObjects.forEach((refObject: RefObject) => {
      nodes.push(this.getNodes(refObject));
      if (refObject.childrenIds && refObject.childrenIds.length) {
        links = [...links, ...this.getLinks(refObject)];
      }
    });

    this.chartData = {
      nodes,
      links,
    };
  }
}
