import { ArrayDataSource, SelectionModel } from '@angular/cdk/collections';
import { FlatTreeControl } from '@angular/cdk/tree';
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
  ],
})
export class ReportingUnitsComponent implements OnInit {
  refObjects = input<Array<RefObject & { level: number }>>();

  wealthReportForEdit = input<WealthReport>();

  public selection: SelectionModel<RefObject>;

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
  }

  public isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource._data.length;
    return numSelected === numRows;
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
      this.dataSource = new ArrayDataSource(this.generateTree(this.refObjects()));

      if (this.wealthReportForEdit()) {
        this.unitsForm
          .get('unitIds')
          .setValue(+this.wealthReportForEdit().unitIds.join(''), { emitEvent: false });
      }
    });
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
