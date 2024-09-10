import { ArrayDataSource } from '@angular/cdk/collections';
import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, effect, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatTreeModule } from '@angular/material/tree';
import { RefObject } from '@app/shared/models';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { ReportingEmptyStepComponent } from '../reporting-empty-step/reporting-empty-step.component';

@UntilDestroy()
@Component({
  selector: 'app-reporting-units',
  templateUrl: './reporting-units.component.html',
  styleUrls: ['./reporting-units.component.scss'],
  standalone: true,
  imports: [
    TranslateModule,
    MatTreeModule,
    MatCheckboxModule,
    MatRadioModule,
    ReactiveFormsModule,
    ReportingEmptyStepComponent,
  ],
})
export class ReportingUnitsComponent {
  refObjects = input<RefObject[]>();

  public treeControl = new FlatTreeControl<RefObject & { level: number; expandable?: boolean }>(
    (node) => node.level,
    (node) => node.expandable,
  );

  public dataSource = null;

  public unitsForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.watchSignalInputChanges();
    this.createUnitsForm();
  }

  public generateUnitName(refObject: RefObject): string {
    if (refObject?.name) {
      return refObject.name;
    }

    if (refObject?.firstName && refObject?.lastName) {
      return `${refObject.firstName} ${refObject.lastName}`;
    }

    return '';
  }

  private createUnitsForm(): void {
    this.unitsForm = this.formBuilder.group({
      unitIds: [[], Validators.required],
    });
  }

  private watchSignalInputChanges(): void {
    effect(() => {
      this.dataSource = new ArrayDataSource(this.assignTreeLevelsToRefObjects(this.refObjects()));
    });
  }

  public hasChild = (_: number, node: RefObject & { level: number; expandable?: boolean }) => node.expandable;

  private assignTreeLevelsToRefObjects(data: RefObject[]): Array<RefObject & { level: number }> {
    // Create a map to store the level of each node by id
    const levelMap = new Map<number, number>();

    // Initialize the level map with all nodes having level -1 (unassigned)
    data.forEach((node) => {
      levelMap.set(node.id, -1);
    });

    // Helper function to recursively find the level of a node
    const findLevel = (nodeId: number): number => {
      // If the level is already assigned, return it
      if (levelMap.get(nodeId) !== -1) {
        return levelMap.get(nodeId)!;
      }

      // Find the node object by id
      const node = data.find((n) => n.id === nodeId);
      if (!node) {
        throw new Error(`Node with id ${nodeId} not found`);
      }

      // If the node has no parents, it is at level 0
      if (node.parentIds.length === 0) {
        levelMap.set(nodeId, 0);
        return 0;
      }

      // Otherwise, calculate the level based on the highest level of its parents
      let maxParentLevel = -1;
      node.parentIds.forEach((parentId) => {
        const parentLevel = findLevel(parentId);
        if (parentLevel > maxParentLevel) {
          maxParentLevel = parentLevel;
        }
      });

      // The level of the current node is one more than the highest level of its parents
      const currentLevel = maxParentLevel + 1;
      levelMap.set(nodeId, currentLevel);
      return currentLevel;
    };

    // Calculate levels for all nodes
    data.forEach((node) => {
      findLevel(node.id);
    });

    // Update the data array with the calculated levels
    return data.map((node) => ({
      ...node,
      level: levelMap.get(node.id),
    }));
  }
}
