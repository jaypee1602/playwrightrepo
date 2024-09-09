import { NgClass } from '@angular/common';
import { Component, input, OnInit, OnChanges } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { FinancialAsset, FinancialAssetType } from '@app/shared/grapql/graphql-types/financial-assets.type';
import { SelectionModel } from '@angular/cdk/collections';
import { PipesModule } from '@app/shared/pipes/pipes.module';

@UntilDestroy()
@Component({
  selector: 'app-reporting-real-estate',
  templateUrl: './reporting-real-estate.component.html',
  styleUrls: ['./reporting-real-estate.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass, PipesModule],
})
export class ReportingRealEstateComponent implements OnInit, OnChanges {
  public selection: SelectionModel<FinancialAsset>;

  public dataSource: MatTableDataSource<FinancialAsset>;

  financialAssets = input<FinancialAsset[]>([]);

  public displayedColumns: string[] = ['select', 'name', 'unit', 'purchasePrice', 'marketValue'];

  ngOnInit(): void {
    this.selection = new SelectionModel<FinancialAsset>(true, []);
  }

  ngOnChanges(): void {
    this.dataSource = new MatTableDataSource<FinancialAsset>(
      this.financialAssets()?.filter((asset) => asset.type === FinancialAssetType.REAL_ESTATE),
    );
  }

  public getSelecteIds(): string[] {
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
