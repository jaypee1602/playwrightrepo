import { Component, OnInit, ViewEncapsulation } from '@angular/core';

// optional import of scroll behaviour
import { UntilDestroy } from '@ngneat/until-destroy';
import { RefObjectService } from '@app/core/services';
import { NodeTypeIds, RefObject } from '@app/core/models';
import { TranslateService } from '@ngx-translate/core';
import { TreeNode } from 'angular13-organization-chart/src/app/modules/org-chart/tree-node';

@UntilDestroy()
@Component({
  selector: 'do-organization-chart',
  templateUrl: './organization-chart.component.html',
  styleUrls: ['./organization-chart.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OrganizationChartComponent implements OnInit {
  tree: TreeNode = {
    css: 'display:none',
    cssClass: 'remove-stroke-parent',
    children: [],
  };

  nodeTypeIds = NodeTypeIds;

  constructor(private refObjectService: RefObjectService, private translateService: TranslateService) {}

  ngOnInit() {
    this.createChartTree();
  }

  public createChartTree() {
    const refObjArr = [];
    let topParentId;
    this.refObjectService.refObjects.forEach((refObj: RefObject) => {
      refObj.parentIds.forEach((parentId) => {
        if (!topParentId) {
          const findParent = this.refObjectService.refObjects.find((item) => item.id === parentId);
          if (!findParent) {
            topParentId = parentId;
          }
        }
      });
      refObjArr.push({
        description: this.getNodeCategory(refObj.nodeType),
        name: this.getNodeName(refObj),
        cssClass: 'node-block',
        css: 'box-shadow: 1px 2px 4px 0px #0000001A !important',
        icon: this.getIconName(refObj),
        parentIds: refObj.parentIds,
        id: refObj.id,
      });
    });
    const arrayToTree = (arr, parent = 1) =>
      arr
        .filter((item) => item.parentIds[0] === parent)
        .map((child) => ({ ...child, children: arrayToTree(arr, child.id) }));
    this.tree.children = arrayToTree(refObjArr, topParentId);
    // eslint-disable-next-line no-param-reassign
    this.tree.children.forEach((item) => (item.cssClass = 'remove-stroke node-block'));
  }

  public getIconName(refObj: RefObject) {
    switch (refObj.nodeType) {
      case this.nodeTypeIds.RefPerson: {
        return 'mi-user';
      }
      case this.nodeTypeIds.RefEnterprise: {
        return 'mi-home';
      }
      case this.nodeTypeIds.RefEstate: {
        return 'icon-company';
      }
      default: {
        return false;
      }
    }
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
}
