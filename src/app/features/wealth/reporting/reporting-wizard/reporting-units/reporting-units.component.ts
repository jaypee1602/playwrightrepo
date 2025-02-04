import { ArrayDataSource, SelectionModel } from '@angular/cdk/collections';
import { FlatTreeControl } from '@angular/cdk/tree';
import { NgClass } from '@angular/common';
import { Component, effect, input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatTreeModule } from '@angular/material/tree';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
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
    NgClass,
  ],
})
export class ReportingUnitsComponent implements OnInit {
  refObjects = input<Array<RefObject & { level: number }>>();

  wealthReportForEdit = input<WealthReport>();

  reportTypeMultiple = input<boolean>();

  public selection: SelectionModel<RefObject>;

  public detached: RefObject[] = [];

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

  ngOnInit(): void {
    this.initSelection();
  }

  public initSelection(): void {
    this.selection = new SelectionModel<RefObject>(true, []);
  }

  public getSelecteIds(): number[] {
    return this.selection.selected.map((value) => value.id);
  }

  public masterToggle(): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSource._data.forEach((row) => this.selection.select(row));
    this.detached = this.getDetachedUnits();
    this.updateFormData();
  }

  public toggle(unit: RefObject) {
    this.selection.toggle(unit);
    this.detached = this.getDetachedUnits();
    this.updateFormData();
  }

  private updateFormData() {
    if (this.detached.length <= 0 && this.selection.selected.length > 0) {
      this.unitsForm.setValue({ unitIds: this.getSelecteIds() }, { emitEvent: true });
    } else {
      this.unitsForm.setValue({ unitIds: [] }, { emitEvent: true });
    }
  }

  public isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource._data.length;
    return numSelected === numRows;
  }

  public isDetached(refObject: RefObject): boolean {
    return this.detached.find((unit) => unit.id === refObject.id) !== undefined;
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
      unitIds: [null, Validators.required],
    });
  }

  private watchSignalInputChanges(): void {
    effect(() => {
      const tree = this.generateTree(this.refObjects());
      this.dataSource = new ArrayDataSource(tree);

      if (this.wealthReportForEdit()) {
        this.unitsForm
          .get('unitIds')
          .setValue(+this.wealthReportForEdit().unitIds.join(''), { emitEvent: false });

        if (this.reportTypeMultiple()) {
          const selectedIds: RefObject[] = [];
          this.wealthReportForEdit().unitIds.forEach((id) => {
            const selectedAccount = tree?.find((value) => value.id === +id);
            if (selectedAccount) {
              selectedIds.push(selectedAccount);
            }
          });
          this.selection.setSelection(...selectedIds);
        }
      }
    });
  }

  private getChildrenFor(data: RefObject[], id: number): RefObject[] {
    return data?.filter((unit) => unit.parentIds.includes(id));
  }

  private buildLevelMap(
    units: Map<number, RefObject>,
    selected: Map<number, RefObject>,
    levelMap: Map<number, RefObject[]>,
    unitId: number,
    level: number,
  ) {
    const unit = selected.get(unitId);
    if (unit) {
      const levelList = levelMap.get(level);
      if (levelList) {
        levelList.push(unit);
      } else {
        levelMap.set(level, [unit]);
      }
    }
    const children = this.getChildrenFor([...units.values()], unitId);
    children.forEach((childUnit) => this.buildLevelMap(units, selected, levelMap, childUnit.id, level + 1));
  }

  private depleteSelected(parentId: number, selected: Map<number, RefObject>) {
    selected.delete(parentId);
    const children = this.getChildrenFor([...selected.values()], parentId);
    if (children) {
      children.forEach((child) => selected.delete(child.id));
      children.forEach((child) => this.depleteSelected(child.id, selected));
    }
  }

  private getDetachedUnits(): RefObject[] {
    const units = new Map(this.refObjects().map((unit: RefObject, _) => [unit.id, unit]));
    const { selected } = this.selection;
    // No units (len = 0) => Not detached, 1 Unit (len = 1) => Cannot be detached either
    if (selected.length <= 1) {
      return [];
    }
    const selectedMap = new Map(selected.map((unit) => [unit.id, unit]));

    const levelMap: Map<number, RefObject[]> = new Map();
    this.buildLevelMap(units, selectedMap, levelMap, 1, 0);

    const lowestKey = Math.min(...levelMap.keys());
    const refObjects = levelMap.get(lowestKey);

    refObjects.forEach((unit) => this.depleteSelected(unit.id, selectedMap));

    return [...selectedMap.values()];
  }

  public hasChild = (_: number, node: RefObject & { level: number; expandable?: boolean }) => node.expandable;

  generateTree(data: Array<RefObject & { level: number }>) {
    const generatedTree = [];

    const setLevelForRefObject = (refObject, parentNodeLevel = -1) => {
      const level = parentNodeLevel + 1;
      if (refObject?.parentIds?.[0] === 1 || (refObject?.parentIds?.[0] !== 1 && level !== 0)) {
        generatedTree.push({ ...refObject, level });
        refObject?.childrenIds.forEach((refObjectId) => {
          const childElement = data.find((refObj) => refObj.id === refObjectId);

          setLevelForRefObject(childElement, level);
        });
      }
    };

    data.forEach((refObject) => {
      setLevelForRefObject(refObject);
    });

    return generatedTree;
  }
}
