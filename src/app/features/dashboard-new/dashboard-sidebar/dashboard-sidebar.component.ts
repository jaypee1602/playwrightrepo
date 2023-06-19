import { Component, OnInit } from '@angular/core';
import { routesList, TaskStatus } from '@app/constants';
import {
  AccountTotalsDescriptor,
  BankAccount,
  InformationUnit,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  RefObject,
} from '@app/core/models';
import { getCreditorsTotalAmount, getDebtorsTotalAmount } from '@app/features/dashboard/dashboard.selectors';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';

// optional import of scroll behaviour
import { getPaymentsAll } from '@app/core/entities';
import { RefObjectService } from '@app/core/services';
import { State } from '@app/core/store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';
import { getIsLoadingRefreshAllConnections } from '@app/features/settings/payments';
import { BankFacadeService } from '@app/features/settings/payments/services/bank/bank-facade.service';

interface PaymentAccountsSum {
  refObjectName: string;
  paymentAccounts: BankAccount[];
}

@UntilDestroy()
@Component({
  selector: 'do-dashboard-sidebar',
  templateUrl: './dashboard-sidebar.component.html',
  styleUrls: ['./dashboard-sidebar.component.scss'],
})
export class DashboardSidebarComponent implements OnInit {
  public count = {
    preAscertainment: 0,
    ascertainment: 0,
    toBeApproved: 0,
    approved: 0,
    paid: 0,
  };

  public routesList = routesList;

  public taskStatus = TaskStatus;

  public paymentAccountsSumArray: PaymentAccountsSum[];

  public totalBalance?: number = 0;

  public creditorsTotalAmountAccounts = 0;

  public creditorsOverdueAmount = 0;

  public debtorsTotalAmountAccounts = 0;

  public debtorsOverdueAmount = 0;

  public isRefreshAllConnectionsLoading$ = this.store.select(getIsLoadingRefreshAllConnections);

  constructor(
    private infoUnitFacadeService: InfoUnitFacadeService,
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private bankFacadeService: BankFacadeService,
  ) {}

  ngOnInit(): void {
    this.loadInfoUnits();
    this.summarizePaymentAccounts();
    this.loadOpenPositions();
  }

  public refreshAllBanksConnections(): void {
    this.bankFacadeService.refreshAllBanksConnections();
  }

  private loadInfoUnits(): void {
    this.infoUnitFacadeService.loadInfoUnits();
    this.infoUnitFacadeService
      .getInfoUnitsByStatusRange(InfoUnitStatusString.CREATED, InfoUnitStatusString.MATCHED)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits: InformationUnit[]) => {
        if (infoUnits && infoUnits.length) {
          this.count = infoUnits.reduce(
            (acc, { status }) => {
              if (InfoUnitStatusNumber[status] <= InfoUnitStatusNumber.PRE_ASCERTAINED) {
                acc.preAscertainment += 1;
              } else if (InfoUnitStatusNumber[status] <= InfoUnitStatusNumber.ASCERTAINED) {
                acc.ascertainment += 1;
              } else if (InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PAYMENT_APPROVED) {
                acc.toBeApproved += 1;
              } else if (status === InfoUnitStatusString.PAYMENT_APPROVED) {
                acc.approved += 1;
              } else if (status === InfoUnitStatusString.PAID) {
                acc.paid += 1;
              }
              return acc;
            },
            {
              preAscertainment: 0,
              ascertainment: 0,
              toBeApproved: 0,
              approved: 0,
              paid: 0,
            },
          );
        }
      });
  }

  private summarizePaymentAccounts(): void {
    combineLatest([this.refObjectService.refObjects$, this.store.select(getPaymentsAll)])
      .pipe(untilDestroyed(this))
      .subscribe(([refList, payments]) => {
        this.calculatePaymentAccounts(refList, payments);
      });
  }

  private calculatePaymentAccounts(refList: RefObject[], payments: BankAccount[]): void {
    this.paymentAccountsSumArray = [];
    refList.forEach((refObject) => {
      const refObjName =
        refObject.name || refObject.firstName + (refObject.lastName ? ` ${refObject.lastName}` : '');
      const accounts = payments.filter((paymentAccount) => paymentAccount.refObjectId === refObject.id);
      if (accounts?.length) {
        this.paymentAccountsSumArray.push({
          refObjectName: refObjName,
          paymentAccounts: accounts,
        });
      }
    });
    this.totalBalance = this.paymentAccountsSumArray.reduce((acc: number, curr) => {
      const count = curr.paymentAccounts.reduce((iAcc: number, iCurr) => {
        const sum = iAcc + (iCurr.balance || 0);
        return sum;
      }, 0);
      const sum = acc + count;
      return sum;
    }, 0);
  }

  private loadOpenPositions(): void {
    this.store
      .select(getCreditorsTotalAmount(false))
      .pipe(untilDestroyed(this))
      .subscribe(
        (
          creditorAccounts: {
            refObjectId: number;
            amountCalculations: AccountTotalsDescriptor[];
          }[],
        ) => {
          this.creditorsTotalAmountAccounts = 0;
          this.creditorsOverdueAmount = 0;
          creditorAccounts.forEach((item) => {
            if (item && item.amountCalculations && item.amountCalculations.length) {
              this.creditorsTotalAmountAccounts += item.amountCalculations.reduce(
                (curr, { totalAmount }) => curr + totalAmount,
                0,
              );

              this.creditorsOverdueAmount += item.amountCalculations.reduce(
                (curr, { overdueAmount }) => curr + overdueAmount,
                0,
              );
            }
          });
        },
      );
    this.store
      .select(getDebtorsTotalAmount(false))
      .pipe(untilDestroyed(this))
      .subscribe(
        (
          debtorAccounts: {
            refObjectId: number;
            amountCalculations: AccountTotalsDescriptor[];
          }[],
        ) => {
          this.debtorsTotalAmountAccounts = 0;
          this.debtorsOverdueAmount = 0;
          debtorAccounts.forEach((item) => {
            if (item && item.amountCalculations && item.amountCalculations.length) {
              this.debtorsTotalAmountAccounts += item.amountCalculations.reduce(
                (curr, { totalAmount }) => curr + totalAmount,
                0,
              );
              this.debtorsOverdueAmount += item.amountCalculations.reduce(
                (curr, { overdueAmount }) => curr + overdueAmount,
                0,
              );
            }
          });
        },
      );
  }
}
