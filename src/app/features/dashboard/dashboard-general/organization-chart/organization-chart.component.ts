import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import * as JSC from 'jscharting';
// optional import of scroll behaviour
import { UntilDestroy } from '@ngneat/until-destroy';
import { RefObjectService } from '@app/shared/services/local';
import { NodeTypeIds, RefObject } from '@app/shared/models';
import { TranslateService } from '@ngx-translate/core';
import { routesList } from '@app/shared/constants';
import { Router } from '@angular/router';
import { Chart } from 'jscharting';

@UntilDestroy()
@Component({
  selector: 'do-organization-chart',
  templateUrl: './organization-chart.component.html',
  styleUrls: ['./organization-chart.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OrganizationChartComponent implements OnInit {
  nodeTypeIds = NodeTypeIds;

  chart: Chart;

  constructor(
    private refObjectService: RefObjectService,
    private translateService: TranslateService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.createChartTree();
  }

  public createChartTree() {
    const refObjArr = [];
    this.refObjectService.refObjects.forEach((refObj: RefObject) => {
      refObjArr.push({
        name: this.getNodeName(refObj),
        id: refObj.id.toString(),
        parent: refObj.parentIds[0] !== 1 ? refObj.parentIds.map((x) => Number(x).toString()).toString() : '',
        attributes: { pos: 'Sales Manager', icon: this.refObjectService.getRefObjectIcon(refObj.id) },
      });
    });
    this.chart = new JSC.Chart('chartDiv', {
      type: 'organizationalStraight',
      series: [
        {
          defaultPoint: {
            label: {
              text: `<div class="shadow-node">
                 <div class="ref-icon ref-pad-%icon">
                 <i class="%icon"></i></div>
                  <div class="ref-object-info">
                  <div class="do-chart-name">%id %name</div>
                  <div class="do-chart-description">%pos</div>
                  </div>
                  </div>`,
              align: 'center',
            },
            connectorLine_color: '#B2BFBF',
            annotation: {
              padding: 0,
              corners: ['round', 'round', 'round', 'round'],
              margin: [15, 5, 10, 0],
              asHTML: true,
            },
            color: 'white',
            tooltip: '',
          },
          defaultPoint_events_click: ($event) => {
            this.navigateToTab($event.currentTarget.id);
          },
          defaultPoint_states: {
            hover: {
              outline: { width: 1, color: 'red' },
            },
          },
          points: [...refObjArr],
        },
      ],
    });
    // console.warn(this.chart);
    const test = [...this.refObjectService.refObjects];
    console.warn(this.buildTree(test));
  }

  buildTree(nodes: RefObject[]): RefObject[] {
    const tree: any[] = [];

    nodes.forEach((node) => {
      node.parentIds.forEach((parentId) => {
        if (this.findValueInTree(nodes, parentId)) {
          this.findValueInTree(nodes, parentId).children.push({ id: node.id });
        } else {
          tree.push({ id: parentId, children: [{ id: node.id }] });
        }
      });
    });

    return tree;
  }

  findValueInTree(array: any[], targetValue: number): any | undefined {
    // eslint-disable-next-line no-restricted-syntax
    for (const item of array) {
      if (item.value === targetValue) {
        return item;
      }

      if (item.children) {
        const result = this.findValueInTree(item.children, targetValue);
        if (result) {
          return result;
        }
      }
    }

    return undefined;
  }

  public getNodeName(refObj: RefObject) {
    return refObj.nodeType === this.nodeTypeIds.RefPerson
      ? `${refObj.firstName} ${refObj.lastName}`
      : refObj.name;
  }

  public getNodeCategory(nodeType) {
    switch (nodeType) {
      case this.nodeTypeIds.RefPerson: {
        return this.translateService.instant('views.refObject.person');
      }
      case this.nodeTypeIds.RefEnterprise: {
        return this.translateService.instant('views.refObject.enterprise');
      }
      case this.nodeTypeIds.RefEstate: {
        return this.translateService.instant('views.refObject.estate');
      }
      default: {
        return false;
      }
    }
  }

  public navigateToTab(id: number) {
    this.router.navigate([`${routesList.dashboard}/${id}`]);
  }
}
