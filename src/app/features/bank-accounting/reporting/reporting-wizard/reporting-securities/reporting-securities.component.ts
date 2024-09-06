import { NgClass } from '@angular/common';
import { Component, input, OnChanges, OnInit } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { SelectionModel } from '@angular/cdk/collections';
import { EnumBankType } from '@app/shared/models';

const ELEMENT_DATA = [
  {
    name: 'Immobilie 1',
    unit: 'Mushnik 1',
    bank: 'BOG',
    purchasePrice: '300000',
    marketValue: '444444',
  },
];

@UntilDestroy()
@Component({
  selector: 'app-reporting-securities',
  templateUrl: './reporting-securities.component.html',
  styleUrls: ['./reporting-securities.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass],
})
export class ReportingSecuritiesComponent implements OnInit, OnChanges {
  public selection: SelectionModel<BankAccountsType>;

  public dataSource: MatTableDataSource<BankAccountsType>;

  public displayedColumns: string[] = ['select', 'name', 'unit', 'bank', 'purchasePrice', 'marketValue'];

  bankAccounts = input<BankAccountsType[]>([]);

  ngOnInit(): void {
    this.selection = new SelectionModel<BankAccountsType>(true, []);
  }

  ngOnChanges(): void {
    console.warn('this.bankAccounts()', this.bankAccounts());
    this.dataSource = new MatTableDataSource<BankAccountsType>(
      this.bankAccounts().filter((account) => account.type === EnumBankType.Security),
    );
  }

  public masterToggle(): void {
    console.warn('masterToggle', this.isAllSelected());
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
