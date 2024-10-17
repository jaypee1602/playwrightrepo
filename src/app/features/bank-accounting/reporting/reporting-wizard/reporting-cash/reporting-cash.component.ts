import { SelectionModel } from '@angular/cdk/collections';
import { NgClass } from '@angular/common';
import { Component, computed, effect, input, OnInit } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { EnumBankType, FinancialAssetTypeEnum } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.type';
import { ReportingEmptyStepComponent } from '../reporting-empty-step/reporting-empty-step.component';

@UntilDestroy()
@Component({
  selector: 'app-reporting-cash',
  templateUrl: './reporting-cash.component.html',
  styleUrls: ['./reporting-cash.component.scss'],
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
export class ReportingCashComponent implements OnInit {
  public selection: SelectionModel<BankAccountsType>;

  public dataSource: MatTableDataSource<BankAccountsType>;

  public displayedColumns: string[] = ['select', 'name', 'unit', 'bank', 'amount'];

  bankAccounts = input<BankAccountsType[]>([]);

  financialAssets = input<FinancialAsset[]>([]);

  filteredBankAccounts = computed(() =>
    this.bankAccounts()?.filter(
      (account) => account.type !== EnumBankType.Security && account.type !== EnumBankType.Loan,
    ),
  );

  wealthReportForEdit = input<WealthReport>();

  constructor() {
    this.watchSignalChanges();
  }

  ngOnInit(): void {
    this.initSelection();
  }

  private watchSignalChanges(): void {
    effect(() => {
      // merge two types of array in one table
      this.dataSource = new MatTableDataSource<BankAccountsType>([
        ...(this.filteredBankAccounts() || []),
        ...((this.financialAssets()
          ?.filter((asset) => asset.type === FinancialAssetTypeEnum.BANK_ACCOUNT)
          ?.map((asset) => {
            return {
              ...asset,
              bank: {
                name: asset.provider,
              },
              balance: asset.marketValue,
            };
          }) as unknown as BankAccountsType[]) || []),
      ]);
      if (this.wealthReportForEdit()) {
        const selectedIds: BankAccountsType[] = [];
        this.wealthReportForEdit().accountIds.forEach((id) => {
          const selectedAccount = this.filteredBankAccounts()?.find((value) => value.id === id);
          if (selectedAccount) {
            selectedIds.push(selectedAccount);
          }
        });
        this.selection.setSelection(...selectedIds);
      }
    });
  }

  public initSelection(): void {
    this.selection = new SelectionModel<BankAccountsType>(true, []);
  }

  public getSelectedIds(isBank: boolean): string[] {
    return this.selection.selected
      ?.filter((item) => (isBank ? item.bank.id : !item.bank.id))
      .map((value) => value.id);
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
