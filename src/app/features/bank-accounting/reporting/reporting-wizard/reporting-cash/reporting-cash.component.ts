import { SelectionModel } from '@angular/cdk/collections';
import { NgClass } from '@angular/common';
import { Component, computed, effect, input, OnInit } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { EnumBankType } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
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

  filteredBankAccounts = computed(() =>
    this.bankAccounts()?.filter(
      (account) => account.type !== EnumBankType.Security && account.type !== EnumBankType.Loan,
    ),
  );

  cleanUpStepsSelections = input<boolean>();

  wealthReportForEdit = input<WealthReport>();

  constructor() {
    this.watchSignalChanges();
  }

  ngOnInit(): void {
    this.initSelection();
  }

  private watchSignalChanges(): void {
    effect(() => {
      this.dataSource = new MatTableDataSource<BankAccountsType>(this.filteredBankAccounts());

      if (this.cleanUpStepsSelections()) {
        this.initSelection();
      }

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

  private initSelection(): void {
    this.selection = new SelectionModel<BankAccountsType>(true, []);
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
