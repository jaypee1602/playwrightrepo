import { Component } from '@angular/core';
import { combineLatest, map, Observable } from 'rxjs';
import { routesList, TaskStatus } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { getPaymentsAll } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { RefObjectService } from '@app/core/services';
import { BankAccount } from '@app/core/models';
import { ActivatedRoute } from '@angular/router';

interface BankAccountPagination extends BankAccount {
  display: boolean;
}

@UntilDestroy()
@Component({
  selector: 'do-bank-account-widget',
  templateUrl: './bank-account-widget.component.html',
  styleUrls: ['./bank-account-widget.component.scss'],
})
export class BankAccountWidgetComponent {
  isLoading$: Observable<boolean>;

  routesList = routesList;

  taskStatus = TaskStatus;

  bankData: BankAccountPagination[] = [];

  totalBalance: number;

  constructor(
    private infoUnitFacadeService: InfoUnitFacadeService,
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private route: ActivatedRoute,
  ) {
    this.infoUnitFacadeService.loadInfoUnits();
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    combineLatest([this.route.params.pipe(map((params) => params?.id)), this.store.select(getPaymentsAll)])
      .pipe(untilDestroyed(this))
      .subscribe(([refId, payments]) => {
        this.bankData = [];
        const banks = payments.filter((paymentAccount) => paymentAccount.refObjectId === Number(refId));
        banks.forEach((item, index) => {
          this.bankData.push({ ...item, ...{ display: index < 2 } });
        });
        this.totalBalance = this.bankData.reduce((accumulator, object) => {
          return accumulator + object.balance;
        }, 0);
      });
  }

  public nextPage() {
    const displayedBanks = this.bankData.filter((item) => item.display);
    const lastDisplayedIndex = this.bankData.indexOf(displayedBanks[displayedBanks.length - 1]);
    // eslint-disable-next-line no-param-reassign
    this.bankData.forEach((item) => (item.display = false));
    for (let i = 1; i <= 2; i += 1) {
      const nextIndex = lastDisplayedIndex + i;
      if (this.bankData[nextIndex]) {
        this.bankData[nextIndex].display = true;
      }
    }
  }

  public previousPage() {
    const displayedBanks = this.bankData.filter((item) => item.display);
    const firstDisplayedIndex = this.bankData.indexOf(displayedBanks[0]);
    // eslint-disable-next-line no-param-reassign
    this.bankData.forEach((item) => (item.display = false));
    for (let i = 1; i <= 2; i += 1) {
      const nextIndex = firstDisplayedIndex - i;
      if (this.bankData[nextIndex]) {
        this.bankData[nextIndex].display = true;
      }
    }
  }
}
