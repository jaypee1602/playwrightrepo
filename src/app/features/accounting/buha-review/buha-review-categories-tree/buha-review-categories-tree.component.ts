import { TotalsDescriptor } from '@app/core/models/refObject.model';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TreeModel, Ng2TreeSettings, NodeExpandedEvent, NodeCollapsedEvent, Tree } from 'o-ngx-tree';

let counter = 0;
declare interface TotalsDescriptorAugmented extends TotalsDescriptor {
  displayed?: boolean;
  value: number;
  children?: TotalsDescriptorAugmented[];
}

@Component({
  selector: 'do-buha-review-categories-tree',
  templateUrl: './buha-review-categories-tree.component.html',
  styleUrls: ['./buha-review-categories-tree.component.scss']
})
export class BuhaReviewCategoriesTreeComponent {

  tree: TreeModel = {
    value: 'root',
    settings: {
      static: true,
      rightMenu: false,
      selectionAllowed: false,
    },
    children: []
  };

  flatList: TotalsDescriptorAugmented[] = [];
  displayedList: TotalsDescriptor[] = [];

  globalSettings: Ng2TreeSettings = {
    rootIsVisible: false,
  };

  private localAccountCategories: TotalsDescriptorAugmented[] = [];

  constructor() { }

  @Input()
  set accountCategories(value: TotalsDescriptor[]) {
    if (value && value.length) {
      counter = 0;
      this.localAccountCategories = this.augmentTotalDescriptors(value);
      const mapped = this.mapTotalDescriptors(this.localAccountCategories);
      this.flatList = this.flattenTotalDescriptors(this.localAccountCategories);
      this.markTopNodesAsDisplayed();
      this.tree = { ...this.tree, children: mapped };
      this.updateDisplayedList();
    }
  }
  get accountCategories(): TotalsDescriptor[] {
    return this.localAccountCategories;
  }

  @Output() displayedCategoriesListChange: EventEmitter<TotalsDescriptor[]> = new EventEmitter();

  handleExpansion(e: NodeExpandedEvent | NodeCollapsedEvent, val) {
    const { node } = e;

    if (!val) {
      this.recursiveMarkAllSubtryItemsInTheFlatListByTree(node, val, true);
    } else {
      this.recursiveMarkItemsInTheFlatListByTree(node, val);
    }
    this.markTopNodesAsDisplayed();
    this.updateDisplayedList();
  }

  private updateDisplayedList() {
    this.filterExpanded();
    this.displayedCategoriesListChange.emit([...this.displayedList]);
  }

  private recursiveMarkItemsInTheFlatListByTree(node: Tree, val: boolean) {
    if (node.foldingCssClass === 'node-leaf' || node.foldingCssClass === 'node-collapsed') {
      return this.markItemInTheFlatList(+node.id, val);
    }
    if (node.foldingCssClass === 'node-expanded') {
      this.markItemInTheFlatList(+node.id, val);
      node.children.forEach(child => {
        this.recursiveMarkItemsInTheFlatListByTree(child, val);
      });
    }
  }

  private recursiveMarkAllSubtryItemsInTheFlatListByTree(node: Tree, val: boolean, ignoreFirst = false) {
    if (!ignoreFirst) {
      this.markItemInTheFlatList(+node.id, val);
    }
    if (node.children) {
      node.children.forEach(child => {
        this.recursiveMarkItemsInTheFlatListByTree(child, val);
      });
    }
  }

  private markItemInTheFlatList(id: number, val: boolean) {
    const index = this.flatList.findIndex(total => total.value === id);
    this.flatList[index] = { ...this.flatList[index], displayed: val };
  }

  private filterExpanded() {
    this.displayedList = this.flatList.filter(item => item.displayed) as TotalsDescriptor[];
  }

  private mapTotalDescriptors(totals: TotalsDescriptorAugmented[]): TreeModel[] {
    return totals.map(total => {
      return {
        value: total.categoryName,
        id: total.value,
        settings: {
          isCollapsedOnInit: true
        },
        children: total.children && total.children.length ? this.mapTotalDescriptors(total.children) : null
      };
    });
  }

  private augmentTotalDescriptors(totals: TotalsDescriptor[]): TotalsDescriptorAugmented[] {
    return totals.map(total => {
      const currentCount = counter += 1;
      return {
        ...total,
        value: currentCount,
        displayName: total.categoryName + currentCount,
        children: total.children && total.children.length ? this.augmentTotalDescriptors(total.children) : null
      };
    });
  }

  private flattenTotalDescriptors(totals: TotalsDescriptorAugmented[]): TotalsDescriptorAugmented[] {
    return totals.reduce((acc, total) => {
      acc.push(total);
      if (total.children && total.children.length) {
        acc.push(...this.flattenTotalDescriptors(total.children));
      }
      return acc;
    }, []);
  }

  private markTopNodesAsDisplayed() {
    this.localAccountCategories.forEach(item => {
      this.flatList.find(total => total.value === item.value).displayed = true;
    });
  }
}
