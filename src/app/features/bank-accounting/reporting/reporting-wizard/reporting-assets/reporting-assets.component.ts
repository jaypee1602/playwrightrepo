import { SelectionModel } from '@angular/cdk/collections';
import { NgClass } from '@angular/common';
import { Component, computed, effect, input, OnInit } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.type';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { FinancialAssetTypeEnum } from '@app/shared/models';
import { ReportingEmptyStepComponent } from '../reporting-empty-step/reporting-empty-step.component';

@UntilDestroy()
@Component({
  selector: 'app-reporting-assets',
  templateUrl: './reporting-assets.component.html',
  styleUrls: ['./reporting-assets.component.scss'],
  standalone: true,
  imports: [
    TranslateModule,
    MatTableModule,
    MatCheckboxModule,
    NgClass,
    PipesModule,
    ReportingEmptyStepComponent,
  ],
})
export class ReportingAssetsComponent implements OnInit {
  public selection: SelectionModel<FinancialAsset>;

  public dataSource: MatTableDataSource<FinancialAsset>;

  financialAssets = input<FinancialAsset[]>([]);

  filteredFinancialAssets = computed(() =>
    this.financialAssets()?.filter(
      (asset) =>
        asset.type !== FinancialAssetTypeEnum.REAL_ESTATE &&
        asset.type !== FinancialAssetTypeEnum.BANK_ACCOUNT &&
        asset.type !== FinancialAssetTypeEnum.INVESTMENT_ACCOUNT &&
        asset.type !== FinancialAssetTypeEnum.LOAN,
    ),
  );

  wealthReportForEdit = input<WealthReport>();

  public displayedColumns: string[] = ['select', 'name', 'unit', 'purchasePrice', 'marketValue'];

  constructor() {
    this.watchSignalChanges();
  }

  ngOnInit(): void {
    this.initSelection();
  }

  private watchSignalChanges(): void {
    effect(() => {
      this.dataSource = new MatTableDataSource<FinancialAsset>(this.filteredFinancialAssets());

      if (this.wealthReportForEdit()) {
        const selectedIds: FinancialAsset[] = [];
        this.wealthReportForEdit().assetIds.forEach((id) => {
          const selectedAccount = this.filteredFinancialAssets()?.find((value) => value.id === id);
          if (selectedAccount) {
            selectedIds.push(selectedAccount);
          }
        });
        this.selection.setSelection(...selectedIds);
      }
    });
  }

  public initSelection(): void {
    this.selection = new SelectionModel<FinancialAsset>(true, []);
  }

  public getSelectedIds(): string[] {
    return this.selection.selected.map((value) => value.id);
  }

  public masterToggle(): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSource.data.forEach((row) => this.selection.select(row));
  }

  public isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }
}
