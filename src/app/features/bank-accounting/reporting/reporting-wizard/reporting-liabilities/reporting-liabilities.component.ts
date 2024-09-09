import { NgClass } from '@angular/common';
import { Component, input, OnInit, OnChanges } from '@angular/core';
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
  selector: 'app-reporting-liabilities',
  templateUrl: './reporting-liabilities.component.html',
  styleUrls: ['./reporting-liabilities.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass, PipesModule],
})
export class ReportingLiabilitiesComponent implements OnInit, OnChanges {
  public selection: SelectionModel<BankAccountsType>;

  public dataSource: MatTableDataSource<BankAccountsType>;

  public displayedColumns: string[] = ['select', 'name', 'unit', 'bank', 'amount'];

  bankAccounts = input<BankAccountsType[]>([]);

  ngOnInit(): void {
    this.selection = new SelectionModel<BankAccountsType>(true, []);
  }

  ngOnChanges(): void {
    this.dataSource = new MatTableDataSource<BankAccountsType>(
      this.bankAccounts()?.filter((account) => account.type === EnumBankType.Loan),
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
