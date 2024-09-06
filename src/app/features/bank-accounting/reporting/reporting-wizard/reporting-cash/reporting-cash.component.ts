import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { BankConnectionType } from '@app/shared/grapql/graphql-types';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';

const ELEMENT_DATA = [
  {
    name: 'Immobilie 1',
    unit: 'Mushnik 1',
    bank: '300000',
    amount: '444444',
  },
];

@UntilDestroy()
@Component({
  selector: 'app-reporting-cash',
  templateUrl: './reporting-cash.component.html',
  styleUrls: ['./reporting-cash.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass],
})
export class ReportingCashComponent {
  public displayedColumns: string[] = ['name', 'unit', 'bank', 'amount'];

  public dataSource = ELEMENT_DATA;

  bankAccounts = input<BankAccountsType[]>([]);
}
