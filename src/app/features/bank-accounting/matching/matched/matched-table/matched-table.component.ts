import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MATCHING_DIFFERENCE_I18N_NAME, MatchingDifferenceAction } from '@app/shared/constants';
import { PaymentAccountType, PaymentInstance, PaymentInstanceTypes } from '@app/shared/models';
import { UtilsService } from '@app/shared/services/local';
import { PageChangeEmit, PageInfo, PaymentInstanceGraphql } from '@app/shared/grapql/graphql-types';
import { PartnerGraphqlService } from '@app/shared/services/graphql/partner.graphql.service';

@Component({
  selector: 'do-matched-table',
  templateUrl: './matched-table.component.html',
  styleUrls: ['./matched-table.component.scss'],
})
export class MatchedTableComponent implements OnInit {
  @Input() public matchings;

  @Input() public isMatchingsLoading: boolean;

  @Output() public deleteMatching = new EventEmitter<number>();

  @Output() public displaySummary = new EventEmitter<PaymentInstance>();

  @Input() public pageInfo: PageInfo;

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  public bankAccountType: PaymentAccountType;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public matchingDifferenceAction: typeof MatchingDifferenceAction;

  public matchingDifferenceName: typeof MATCHING_DIFFERENCE_I18N_NAME;

  protected readonly Number = Number;

  constructor(
    private utilsService: UtilsService,
    private partnerGraphqlService: PartnerGraphqlService,
  ) {}

  public ngOnInit(): void {
    this.bankAccountType = PaymentAccountType.BANK_ACCOUNT;
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.matchingDifferenceName = MATCHING_DIFFERENCE_I18N_NAME;
    this.matchingDifferenceAction = MatchingDifferenceAction;
  }

  public getPartnerNameById(partnerId: number): string {
    const partner = this.partnerGraphqlService.getPartnerByID(partnerId);
    return partner?.company || '';
  }

  public getDueDateByPayementInstanceType(paymentInstance: PaymentInstance): string {
    return paymentInstance.type === PaymentInstanceTypes.REGULAR
      ? paymentInstance.dueDate
      : paymentInstance.executionDate;
  }

  public onDeleteMatching(id: number) {
    this.deleteMatching.emit(id);
  }

  public onDisplaySummary(paymentInstance: PaymentInstance): void {
    this.displaySummary.emit(paymentInstance);
  }

  public isNegativeAmount(informationUnitCategory) {
    return this.utilsService.isNegativeAmount(informationUnitCategory);
  }

  calUnmatchedAmount(paymentInstances: PaymentInstanceGraphql[]) {
    return paymentInstances?.reduce(
      (acc, value) => acc + (value?.financialAccounting.unmatchedAmount || 0),
      0,
    );
  }
}
