import { NgClass } from '@angular/common';
import { Component, input, OnChanges, OnInit } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { SelectionModel } from '@angular/cdk/collections';
import { EnumBankType } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';

@UntilDestroy()
@Component({
  selector: 'app-reporting-cash',
  templateUrl: './reporting-cash.component.html',
  styleUrls: ['./reporting-cash.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass, PipesModule],
})
export class ReportingCashComponent implements OnInit, OnChanges {
  public selection: SelectionModel<BankAccountsType>;

  public dataSource: MatTableDataSource<BankAccountsType>;

  public displayedColumns: string[] = ['select', 'name', 'unit', 'bank', 'amount'];

  bankAccounts = input<BankAccountsType[]>([]);

  ngOnInit(): void {
    this.selection = new SelectionModel<BankAccountsType>(true, []);
  }

  ngOnChanges(): void {
    this.dataSource = new MatTableDataSource<BankAccountsType>(
      this.bankAccounts().filter(
        (account) => account.type !== EnumBankType.Security && account.type !== EnumBankType.Loan,
      ),
    );

    console.warn(
      'cash',
      this.bankAccounts().filter(
        (account) => account.type !== EnumBankType.Security && account.type !== EnumBankType.Loan,
      ),
    );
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
