import { ArrayDataSource } from '@angular/cdk/collections';
import { FlatTreeControl } from '@angular/cdk/tree';
import { Component } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatTreeModule } from '@angular/material/tree';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

interface ExampleFlatNode {
  expandable: boolean;
  name: string;
  level: number;
}

const TREE_DATA: ExampleFlatNode[] = [
  {
    name: 'Fruit',
    expandable: false,
    level: 0,
  },
  {
    name: 'Apple',
    expandable: false,
    level: 1,
  },
  {
    name: 'Broccoli',
    expandable: false,
    level: 2,
  },
];

@UntilDestroy()
@Component({
  selector: 'app-reporting-units',
  templateUrl: './reporting-units.component.html',
  styleUrls: ['./reporting-units.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTreeModule, MatCheckboxModule, MatRadioModule],
})
export class ReportingUnitsComponent {
  public treeControl = new FlatTreeControl<ExampleFlatNode>(
    (node) => node.level,
    (node) => node.expandable,
  );

  public dataSource = new ArrayDataSource(TREE_DATA);

  public hasChild = (_: number, node: ExampleFlatNode) => node.expandable;

  public getParentNode(node: ExampleFlatNode) {
    const nodeIndex = TREE_DATA.indexOf(node);

    for (let i = nodeIndex - 1; i >= 0; i -= 1) {
      if (TREE_DATA[i].level === node.level - 1) {
        return TREE_DATA[i];
      }
    }

    return null;
  }
}
