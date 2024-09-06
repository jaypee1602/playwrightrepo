import { NgClass } from '@angular/common';
import { Component, input, OnChanges, OnInit } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { SelectionModel } from '@angular/cdk/collections';
import { EnumBankType } from '@app/shared/models';
import { SecuritiesGraphqlService } from '@app/shared/services/graphql/securities.graphql.service';
import { PageType } from '@app/shared/grapql/graphql-types';
import { Securities } from '@app/shared/grapql/graphql-types/securities.type';
import { PipesModule } from '@app/shared/pipes/pipes.module';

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
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass, PipesModule],
})
export class ReportingSecuritiesComponent implements OnInit, OnChanges {
  public selection: SelectionModel<Securities>;

  public dataSource: MatTableDataSource<Securities>;

  public displayedColumns: string[] = ['select', 'name', 'unit', 'bank', 'purchasePrice', 'marketValue'];

  bankAccounts = input<BankAccountsType[]>([]);

  constructor(private securitiesGraphqlService: SecuritiesGraphqlService) {}

  ngOnInit(): void {
    this.selection = new SelectionModel<Securities>(true, []);
  }

  ngOnChanges(): void {
    let securitiesArr = [];
    this.bankAccounts()
      .filter((account) => account.type === EnumBankType.Security)
      .forEach((account) => {
        console.warn('account');
        this.securitiesGraphqlService
          .getSecurities(
            {
              accountIds: [Number(account.id)],
              pageContext: {
                cursor: null,
                pageType: PageType.Next,
                pageSize: 1000,
              },
            },
            undefined,
          )
          .subscribe((securities) => {
            // securitiesArr.push(securities);
            securitiesArr = [...securitiesArr, ...securities.map((security) => security.node)];
            this.dataSource = new MatTableDataSource<Securities>(
              securitiesArr.map((security) => {
                return {
                  ...security,
                  unitName: account.unitName,
                  bankName: account.bank.name,
                };
              }),
            );
            console.warn('securitiesArr', this.dataSource.data);
          });
      });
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
