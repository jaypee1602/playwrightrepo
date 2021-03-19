import { TotalsDescriptor } from '@app/core/models/refObject.model';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import {
  TreeModel,
  Ng2TreeSettings,
  NodeExpandedEvent,
  NodeCollapsedEvent,
  Tree,
} from 'o-ngx-tree';

let counter = 0;
declare interface TotalsDescriptorAugmented extends TotalsDescriptor {
  displayed?: boolean;
  value: number;
  children?: TotalsDescriptorAugmented[];
}

@Component({
  selector: 'do-categories-tree',
  templateUrl: './categories-tree.component.html',
  styleUrls: ['./categories-tree.component.scss'],
})
export class CategoriesTreeComponent {
  tree: TreeModel = {
    value: 'root',
    settings: {
      static: true,
      rightMenu: false,
      selectionAllowed: false,
    },
    children: [],
  };

  flatList: TotalsDescriptorAugmented[] = [];

  displayedList: TotalsDescriptor[] = [];

  globalSettings: Ng2TreeSettings = {
    rootIsVisible: false,
  };

  private localAccountCategories: TotalsDescriptorAugmented[] = [];

  @Input() openOnInit = false;

  @Input() compact = false;

  @Input() showValue = false;

  @Input() expansionDepth = Number.MAX_SAFE_INTEGER;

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

  @Output() displayedCategoriesListChange: EventEmitter<
    TotalsDescriptor[]
  > = new EventEmitter();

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
    if (
      node.foldingCssClass === 'node-leaf' ||
      node.foldingCssClass === 'node-collapsed'
    ) {
      return this.markItemInTheFlatList(+node.id, val);
    }
    if (node.foldingCssClass === 'node-expanded') {
      this.markItemInTheFlatList(+node.id, val);
      node.children.forEach((child) => {
        this.recursiveMarkItemsInTheFlatListByTree(child, val);
      });
    }
  }

  private recursiveMarkAllSubtryItemsInTheFlatListByTree(
    node: Tree,
    val: boolean,
    ignoreFirst = false,
  ) {
    if (!ignoreFirst) {
      this.markItemInTheFlatList(+node.id, val);
    }
    if (node.children) {
      node.children.forEach((child) => {
        this.recursiveMarkItemsInTheFlatListByTree(child, val);
      });
    }
  }

  private markItemInTheFlatList(id: number, val: boolean) {
    const index = this.flatList.findIndex((total) => total.value === id);
    this.flatList[index] = { ...this.flatList[index], displayed: val };
  }

  private filterExpanded() {
    this.displayedList = this.flatList.filter(
      (item) => item.displayed,
    ) as TotalsDescriptor[];
  }

  private mapTotalDescriptors(
    totals: TotalsDescriptorAugmented[],
    depth = 1,
  ): TreeModel[] {
    return totals.map((total) => {
      const template = `
        <table class="mini">
          <tr>
            <td class="value-cell">${total.categoryName}:</td>
            <td class="number-cell">${total.totalAmount}</td>
          </tr>
        </table>`;
      const templates = this.showValue
        ? { node: template, leaf: template }
        : {};

      return {
        value: this.showValue ? '' : total.categoryName,
        id: total.value,
        settings: {
          isCollapsedOnInit: !this.openOnInit || this.expansionDepth < depth,
          templates,
        },
        children:
          total.children && total.children.length
            ? this.mapTotalDescriptors(total.children, depth + 1)
            : null,
      };
    });
  }

  private augmentTotalDescriptors(
    totals: TotalsDescriptor[],
  ): TotalsDescriptorAugmented[] {
    return totals.map((total) => {
      const currentCount = (counter += 1);
      return {
        ...total,
        value: currentCount,
        displayName: total.categoryName + currentCount,
        children:
          total.children && total.children.length
            ? this.augmentTotalDescriptors(total.children)
            : null,
      };
    });
  }

  private flattenTotalDescriptors(
    totals: TotalsDescriptorAugmented[],
  ): TotalsDescriptorAugmented[] {
    return totals.reduce((acc, total) => {
      acc.push(total);
      if (total.children && total.children.length) {
        acc.push(...this.flattenTotalDescriptors(total.children));
      }
      return acc;
    }, []);
  }

  private markTopNodesAsDisplayed() {
    this.localAccountCategories.forEach((item) => {
      this.flatList.find(
        (total) => total.value === item.value,
      ).displayed = true;
    });
  }
}
