import { TotalsDescriptor } from '@app/shared/models';
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { NestedTreeControl } from '@angular/cdk/tree';
import { BalanceSheet, BalanceSheetCategory } from '@app/shared/models/buha.model';

let counter = 0;
declare interface TotalsDescriptorAugmented extends BalanceSheet {
  displayed?: boolean;
  value: number;
  children?: TotalsDescriptorAugmented[];
}

@Component({
  selector: 'do-categories-tree',
  templateUrl: './categories-tree.component.html',
  styleUrls: ['./categories-tree.component.scss'],
})
export class CategoriesTreeComponent implements OnInit {
  flatList: TotalsDescriptorAugmented[] = [];

  displayedList: BalanceSheet[] = [];

  treeControl = new NestedTreeControl<TotalsDescriptorAugmented>((node) => node.children);

  dataSource = new MatTreeNestedDataSource<TotalsDescriptorAugmented>();

  private localAccountCategories: any[] = [];

  @Input() openOnInit = false;

  @Input() compact = false;

  @Input() showValue = false;

  @Input() expansionDepth = Number.MAX_SAFE_INTEGER;

  @Input()
  set accountCategories(totals: BalanceSheetCategory[]) {
    if (totals?.length) {
      this.initializeData(totals);
    }
  }

  get accountCategories(): BalanceSheetCategory[] {
    return this.localAccountCategories;
  }

  @Output() displayedCategoriesListChange = new EventEmitter<BalanceSheet[]>();

  ngOnInit() {
    if (this.localAccountCategories.length === 0 && this.accountCategories) {
      this.initializeData(this.accountCategories);
    }
  }

  hasChild = (_: number, node: TotalsDescriptorAugmented) => !!node.children && node.children.length > 0;

  toggleNode(node: TotalsDescriptorAugmented): void {
    if (this.treeControl.isExpanded(node)) {
      this.treeControl.collapse(node);
      this.handleExpansion(node, false);
    } else {
      this.treeControl.expand(node);
      this.handleExpansion(node, true);
    }
  }

  handleExpansion(node: TotalsDescriptorAugmented, val: boolean): void {
    if (!val) {
      this.recursiveMarkAllSubtreeItemsInTheFlatListByNode(node, val, true);
    } else {
      this.recursiveMarkItemsInTheFlatListByNode(node, val);
    }
    this.markTopNodesAsDisplayed();
    this.updateDisplayedList();
  }

  private initializeData(totals: BalanceSheetCategory[]) {
    counter = 0;
    this.localAccountCategories = this.augmentTotalDescriptors(totals);
    this.flatList = this.flattenTotalDescriptors(this.localAccountCategories);
    console.warn('localAccountCategories', this.localAccountCategories);
    console.warn('flatList', this.flatList);
    this.markTopNodesAsDisplayed(true);
    this.updateDisplayedList();
    this.dataSource.data = this.localAccountCategories;
    this.treeControl.dataNodes = this.localAccountCategories;
    this.treeControl.expandAll();
  }

  private updateDisplayedList() {
    this.filterExpanded();
    this.displayedCategoriesListChange.emit([...this.displayedList]);
  }

  private recursiveMarkItemsInTheFlatListByNode(node: TotalsDescriptorAugmented, val: boolean) {
    this.markItemInTheFlatList(node.value, val);

    if (this.treeControl.isExpanded(node)) {
      node.children?.forEach((child) => {
        this.recursiveMarkItemsInTheFlatListByNode(child, val);
      });
    }
  }

  private recursiveMarkAllSubtreeItemsInTheFlatListByNode(
    node: TotalsDescriptorAugmented,
    val: boolean,
    ignoreFirst = false,
  ) {
    if (!ignoreFirst) {
      this.markItemInTheFlatList(node.value, val);
    }
    node.children?.forEach((child) => {
      this.recursiveMarkAllSubtreeItemsInTheFlatListByNode(child, val);
    });
  }

  private markItemInTheFlatList(id: number, val: boolean) {
    const index = this.flatList.findIndex((total) => total.value === id);
    if (index !== -1) {
      this.flatList[index] = { ...this.flatList[index], displayed: val };
    }
  }

  private filterExpanded() {
    this.displayedList = this.flatList.filter((item) => item.displayed) as BalanceSheet[];
  }

  private augmentTotalDescriptors(totals: any[]): TotalsDescriptorAugmented[] {
    return totals.map((total) => {
      counter += 1;
      const currentCount = counter;
      return {
        ...total,
        value: currentCount,
        category: total.category,
        displayName: total.category.name,
        children: total?.children?.length ? this.augmentTotalDescriptors(total.children) : null,
      };
    });
  }

  private flattenTotalDescriptors(totals: TotalsDescriptorAugmented[]): TotalsDescriptorAugmented[] {
    return totals.reduce((acc, total) => {
      acc.push(total);
      if (total?.children?.length) {
        acc.push(...this.flattenTotalDescriptors(total.children));
      }
      return acc;
    }, []);
  }

  private markTopNodesAsDisplayed(displayAll = false) {
    if (displayAll) {
      this.flatList = this.flatList.map((item) => {
        return { ...item, displayed: true };
      });
    } else {
      this.localAccountCategories.forEach((item) => {
        this.flatList.find((total) => total.value === item.value).displayed = true;
      });
    }
  }
}
