import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatchingDifferenceAction, MATCHING_DIFFERENCE_I18N_NAME } from '@app/constants';
import { PaymentAccountType, PaymentInstance, PaymentInstanceTypes } from '@app/core/models';

@Component({
  selector: 'do-matched-table',
  templateUrl: './matched-table.component.html',
  styleUrls: ['./matched-table.component.scss'],
})
export class MatchedTableComponent implements OnInit {
  @Input() public matchings;

  @Input() public isMatchingsLoading: boolean;

  @Input() public isTransactionsLoading: boolean;

  @Input() public isPaymentInstancesLoading: boolean;

  @Output() public deleteMatching = new EventEmitter<number>();

  @Output() public displaySummary = new EventEmitter<PaymentInstance>();

  public bankAccountType: PaymentAccountType;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public matchingDifferenceAction: typeof MatchingDifferenceAction;

  public matchingDifferenceName: typeof MATCHING_DIFFERENCE_I18N_NAME;

  public preloadContentDebounce: boolean;

  public ngOnInit(): void {
    this.preloadContent();
    this.bankAccountType = PaymentAccountType.BANK_ACCOUNT;
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.matchingDifferenceName = MATCHING_DIFFERENCE_I18N_NAME;
    this.matchingDifferenceAction = MatchingDifferenceAction;
  }

  public onDeleteMatching(id: number) {
    this.deleteMatching.emit(id);
  }

  public onDisplaySummary(paymentInstance: PaymentInstance): void {
    this.displaySummary.emit(paymentInstance);
  }

  private preloadContent(): void {
    setTimeout(() => (this.preloadContentDebounce = true), 10000);
  }
}
