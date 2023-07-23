import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AccountTotalsDescriptor, PartnerType } from '@app/shared/models';
import { State } from '@app/core/store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { getCreditorsTotalAmount, getDebtorsTotalAmount } from '../../dashboard-state/dashboard.selectors';

interface TotalAmountAccounts {
  refObjectId: number;
  amountCalculations: AccountTotalsDescriptor[];
}

@UntilDestroy()
@Component({
  selector: 'do-partners-widget',
  templateUrl: './partners-widget.component.html',
  styleUrls: ['./partners-widget.component.scss'],
})
export class PartnersWidgetComponent {
  private totalAmountAccounts: TotalAmountAccounts[] = [];

  public expanded = false;

  public title = '';

  @Input() set partnerType(type: PartnerType) {
    if (type === PartnerType.creditor) {
      this.store
        .select(getCreditorsTotalAmount(true))
        .pipe(untilDestroyed(this))
        .subscribe((creditorAccounts) => {
          this.totalAmountAccounts = creditorAccounts;
        });
    } else {
      this.store
        .select(getDebtorsTotalAmount(true))
        .pipe(untilDestroyed(this))
        .subscribe((debtorAccounts) => {
          this.totalAmountAccounts = debtorAccounts;
        });
    }
    this.title =
      type === PartnerType.creditor
        ? this.translateService.instant('views.dashBoard.creditors')
        : this.translateService.instant('views.dashBoard.debtors');
  }

  get getTotalAmountByRefId(): TotalAmountAccounts {
    const refObjectId = +this.activatedRoute.snapshot.paramMap.get('id');
    if (refObjectId) {
      return this.totalAmountAccounts.find((item) => item?.refObjectId === refObjectId);
    }
    return null;
  }

  get getTotalAmountSum(): number {
    const result = this.getTotalAmountByRefId?.amountCalculations.reduce(
      (acc, curr) => acc + curr.totalAmount,
      0,
    );
    return result || 0;
  }

  constructor(
    private store: Store<State>,
    private translateService: TranslateService,
    private activatedRoute: ActivatedRoute,
  ) {}

  sortItems(): void {
    this.expanded = !this.expanded;
  }

  getSortedItems(array: AccountTotalsDescriptor[]): AccountTotalsDescriptor[] {
    return array.sort((a, b) =>
      this.expanded ? a.totalAmount - b.totalAmount : b.totalAmount - a.totalAmount,
    );
  }
}
