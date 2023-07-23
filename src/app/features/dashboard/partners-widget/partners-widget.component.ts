import { TranslateService } from '@ngx-translate/core';
import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { AccountTotalsDescriptor, PartnerType } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getCreditorsTotalAmount, getDebtorsTotalAmount } from '../dashboard.selectors';

@UntilDestroy()
@Component({
  selector: 'do-partners-widget',
  templateUrl: './partners-widget.component.html',
  styleUrls: ['./partners-widget.component.scss'],
})
export class PartnersWidgetComponent {
  totalAmountAccounts: {
    refObjectId: number;
    amountCalculations: AccountTotalsDescriptor[];
  }[] = [];

  title: string;

  @Input() set partnerType(type: PartnerType) {
    if (type === PartnerType.creditor) {
      this.store
        .select(getCreditorsTotalAmount(true))
        .pipe(untilDestroyed(this))
        .subscribe((creditorAccounts) => {
          this.totalAmountAccounts = creditorAccounts.filter((item) => item.amountCalculations?.length);
        });
    } else {
      this.store
        .select(getDebtorsTotalAmount(true))
        .pipe(untilDestroyed(this))
        .subscribe((debtorAccounts) => {
          this.totalAmountAccounts = debtorAccounts.filter((item) => item.amountCalculations?.length);
        });
    }
    this.title =
      type === PartnerType.creditor
        ? this.translateService.instant('views.dashBoard.creditors')
        : this.translateService.instant('views.dashBoard.debtors');
  }

  constructor(private store: Store<State>, private translateService: TranslateService) {}
}
