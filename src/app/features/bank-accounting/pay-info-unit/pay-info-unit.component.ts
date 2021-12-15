import { Component, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ActivatedRoute, Router } from '@angular/router';
import { PartnerService, StoreService } from '@app/core/services';
import {
  getInfoUnitsByStatusRange,
  getPaymentsAll,
  getPaymentsIsLoading,
  EntityActions,
  getInfoUnitsIsLoading,
} from '@app/core/entities';
import { InformationUnit, CreatePaymentData, RefObject, InfoUnitStatus, BankAccount } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FilterNames } from '@app/constants';
import * as actions from '../bank-accounting.actions';

declare interface InformationUnitAugmented extends InformationUnit {
  purpose?: string;
}

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html',
  styleUrls: ['./pay-info-unit.component.scss'],
})
export class PayInfoUnitComponent implements OnInit {
  informationUnits$: Observable<InformationUnit[]>;

  paymentAccounts: BankAccount[] = [];

  selectedPayment: BankAccount;

  isLoadingInfoUnits$: Observable<boolean>;

  isLoadingPayments$: Observable<boolean>;

  filterValue: { value: RefObject[]; name: FilterNames };

  selectedRefObject: RefObject;

  totalAmount = null;

  clearSelection: Subject<void> = new Subject();

  payments: CreatePaymentData[];

  bankAccountsByRefObject: BankAccount[];

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private partnerService: PartnerService,
    private storeService: StoreService,
  ) {
    this.informationUnits$ = this.store.select(getInfoUnitsByStatusRange, {
      min: InfoUnitStatus.PAYMENT_APPROVED,
      max: InfoUnitStatus.PAID,
    });
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        this.paymentAccounts = payments.filter((payment) => payment.type === 'Checking');
      });
    this.isLoadingInfoUnits$ = store.select(getInfoUnitsIsLoading);
    this.isLoadingPayments$ = store.select(getPaymentsIsLoading);

    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    this.checkForCallbackAfterAuth();
  }

  ngOnInit(): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
  }

  onSelectInfoUnits(infoUnits: InformationUnit[]): void {
    if (infoUnits && infoUnits.length) {
      this.totalAmount = infoUnits.reduce((initAmount, el) => initAmount + el.accounting.totalAmount, 0);
      this.payments = infoUnits.map((item: InformationUnitAugmented) => ({
        informationUnitId: item.id,
        simpleBankAccountId: item.partnerId && this.getSimpleBankAccountId(item.partnerId),
        recipient: this.partnerService.getPartnerName(item.partnerId),
        purpose: item.purpose || item.invoiceNumber,
      }));
    } else {
      this.payments = [];
      this.totalAmount = null;
    }
  }

  getSimpleBankAccountId(partnerId: number): number {
    const partner = this.partnerService.getPartnerByID(partnerId);
    const bankConnection = partner && partner.bankConnections.find((item) => item.preferred);
    return bankConnection && bankConnection.id;
  }

  onSelectPayment(payment: [BankAccount]): void {
    [this.selectedPayment] = payment;
  }

  pay(): void {
    this.store.dispatch(
      actions.createPayment({
        finApiBankAccountId: this.selectedPayment.id,
        payments: this.payments,
      }),
    );
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.clearSelections();
    this.handleFilterValues(this.selectedRefObject);
    this.bankAccountsByRefObject = this.getBankAccountsByRefObject(this.selectedRefObject);
  }

  getBankData(id: number | string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      queryParamsHandling: '',
    });
    this.store.dispatch(actions.loadBankData({ id }));
  }

  handleFilterValues(refObject: RefObject): void {
    this.filterValue = refObject ? { value: [refObject], name: FilterNames.refObjectId } : null;
  }

  clearSelections(): void {
    this.clearSelection.next();
    this.totalAmount = null;
    this.selectedPayment = null;
  }

  checkForCallbackAfterAuth(): void {
    const callbackUuid = this.storeService.getPersisted('callbackUuid');
    if (callbackUuid) {
      this.getBankData(callbackUuid);
    }
  }

  getBankAccountsByRefObject(refObject: RefObject): BankAccount[] {
    return this.paymentAccounts.filter((payment) => payment?.refObjectId === refObject?.id);
  }
}
