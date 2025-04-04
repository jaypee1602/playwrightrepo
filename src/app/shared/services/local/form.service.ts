import hash from 'hash-it';
import { Injectable } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { UtilsService } from '@app/shared/services/local/utils.service';
import {
  Categories,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  JournalEntryStatus,
  LineItem,
  LineItemList,
  Month,
  Partner,
  PaymentInstance,
  PaymentInstanceTypes,
  Position,
  TaxAccountType,
} from '@app/shared/models';
// import { StandardTaxAccountNumbersForOCR } from '@app/shared/constants';
import { YEARS_LIST } from '@app/shared/components/month-select/month-select.component';
import { AccountService, BookingCalculationService } from '@app/shared/services/local';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants';
import { RefObjectService } from './ref-object.service';

@Injectable({
  providedIn: 'root',
})
export class FormService {
  constructor(
    private fb: FormBuilder,
    private utils: UtilsService,
    private accountService: AccountService,
    private refObjectService: RefObjectService,
    private bookingCalculationService: BookingCalculationService,
  ) {}

  getPaymentPosition(sourceType: JournalEntrySourceType): FormGroup {
    return this.fb.group(this.getPaymentPositionData(sourceType));
  }

  private getPaymentPositionData(sourceType: JournalEntrySourceType) {
    const isManualBooking = sourceType === JournalEntrySourceType.MANUAL_BOOKING;
    const isUPV = sourceType === JournalEntrySourceType.UPV;
    return {
      id: [null],
      konto: [null, isUPV ? this.utils.getConditionalRequiredValidator('gegenKonto') : Validators.required],
      gegenKonto: [
        null,
        // eslint-disable-next-line
        isManualBooking
          ? Validators.required
          : isUPV
            ? this.utils.getConditionalRequiredValidator('konto')
            : null,
      ],
      netto: [null, [Validators.required, Validators.min(0.1)]],
      taxBookingAccountId: [null],
      costCenter1Id: [null],
      costCenter2Id: [null],
      ust: [null],
      betrag: [null, isManualBooking ? null : Validators.required],
      bookingNote: [null],
      belegfeld2: [null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null, Validators.required],
        month: [null, Validators.required],
      }),
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      shouldApplyTaxQuota: [false],
      taxDeductionQuota: [null],
      vatType: [null],
      isAdvanced: [false], // added for handling 'advanced' position fields
      isRecurring: [false], // added for handling 'recurring' checkbox
      status: [null],
      period: [null],
      recurrences: [null],
      executionDate: [null],
      scheduledServiceDateStart: [null],
      scheduledServiceDateEnd: [null],
      taxType: [null],
      paymentInstanceId: [null],
    };
  }

  getBlankDetailsForm(
    sourceType: JournalEntrySourceType,
    flatMode = false,
    lineItemCount: number = 1,
  ): FormGroup {
    const isManualBooking = sourceType === JournalEntrySourceType.MANUAL_BOOKING;
    const accounting = this.fb.group({
      documentDate: [null, isManualBooking ? Validators.required : null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null],
        month: [null],
      }),
      currency: ['EUR'],
    });
    return flatMode
      ? this.fb.group({
          ...this.getPaymentPositionData(sourceType),
          accounting,
          positions: null,
        })
      : this.fb.group({
          accounting,
          positions: this.fb.array(this.getPositionArray(sourceType, lineItemCount)),
        });
  }

  private getPositionArray(sourceType: JournalEntrySourceType, lineItemCount: number = 1) {
    const arr = Array(lineItemCount);
    for (let i = 0; i < lineItemCount; i += 1) {
      arr[i] = this.getPaymentPosition(sourceType);
    }
    return arr;
  }

  // eslint-disable-next-line max-len
  private prePopulatePosition(
    { amount, amountExVat, title, vatAmount, vatCode, vatPercentage, accountId }: LineItemList,
    category: string,
  ) {
    // code below is outdated. it will be fixed regarding to this one https://do24.atlassian.net/browse/WEB-371
    // let taxBookingAccountId;
    // if (vatAmount) {
    //   const percent = (vatAmount / amountExVat).toFixed(2);
    //   if (percent === '0.19') {
    //     taxBookingAccountId = this.accountService.getTaxAccountIdByNumber(
    //       StandardTaxAccountNumbersForOCR['19%'],
    //     );
    //   } else if (percent === '0.07') {
    //     taxBookingAccountId = this.accountService.getTaxAccountIdByNumber(
    //       StandardTaxAccountNumbersForOCR['7%'],
    //     );
    //   } else {
    //     taxBookingAccountId = this.accountService.getTaxAccountIdByNumber(
    //       StandardTaxAccountNumbersForOCR.custom,
    //     );
    //   }
    // }

    return {
      betrag: amount / 100,
      netto: amount / 100,
      // netto: amountExVat / 100, this is temporary, we'll see if needed after backend implementation
      bookingNote: title,
      // ust: vatAmount ? vatAmount / 100 : null, this is temporary, we'll see if needed after backend implementation
      ust: null,
      konto: category === Categories.INCOMING_INVOICE ? accountId : null,
      gegenKonto: category === Categories.OUTGOING_INVOICE ? accountId : null,
      taxBookingAccountId: this.getTaxAccountPercentage(category, vatPercentage),
    };
  }

  private getTaxAccountPercentage(category: string, vatPercentage: number) {
    if (category === Categories.INCOMING_INVOICE.toString()) {
      return this.getTaxAccountTypeByPercentageIncoming(vatPercentage);
    }
    if (category === Categories.OUTGOING_INVOICE.toString()) {
      return this.getTaxAccountTypeByPercentageOutgoing(vatPercentage);
    }
    return this.getTaxAccountTypeByPercentageOutgoing(vatPercentage);
  }

  private getTaxAccountTypeByPercentageIncoming(percent: number): TaxAccountType {
    switch (percent) {
      case 0:
        return TaxAccountType.IO;
      case 7:
        return TaxAccountType.I7;
      case 19:
        return TaxAccountType.I19;
      default:
        return TaxAccountType.I_NONE;
    }
  }

  private getTaxAccountTypeByPercentageOutgoing(percent: number): TaxAccountType {
    switch (percent) {
      case 0:
        return TaxAccountType.O0;
      case 7:
        return TaxAccountType.O7;
      case 19:
        return TaxAccountType.O19;
      default:
        return TaxAccountType.O_NONE;
    }
  }

  getDueDateFromOCR(lineItems: LineItem[]): string | null {
    if (lineItems && !lineItems.length) {
      return null;
    }
    // get all dates list and return latest date
    const datesList = lineItems.map((item: LineItem) => item.created);
    const date = datesList.reduce((a, b) => (a > b ? a : b));
    return this.utils.dateToStringOfYearAndMonthAndDay(date);
  }

  getPrePopulatedDetailsForm(lineItems: LineItem[], category: string = null): FormGroup {
    const flattedArray: LineItemList[] = lineItems.reduce(
      (acc, { lineItemList }) => [...acc, ...lineItemList],
      [],
    );
    const flattedFilteredArray = flattedArray.filter((x) => x.amountExVat !== 0);
    const positions = flattedFilteredArray.map((lineItemList) =>
      this.prePopulatePosition(lineItemList, category),
    );
    const form = this.getBlankDetailsForm(JournalEntrySourceType.UPV, false, positions.length);
    const linesFormArray = form.get('positions') as FormArray;
    linesFormArray.patchValue(positions);
    return form;
  }

  getBlankDetailsAccounting(): FormGroup {
    return this.fb.group({
      invoiceNumber: [null],
      accounting: this.fb.group({
        documentDate: [null, Validators.required],
        dueDate: [null, Validators.required],
        preliminaryVatReturnDate: this.fb.group({
          year: [null, Validators.required],
          month: [null, Validators.required],
        }),
        serviceDateStart: [null, Validators.required],
        serviceDateEnd: [null],
        currency: ['EUR', Validators.required],
      }),
    });
  }

  getBlankContract(): FormGroup {
    return this.fb.group({
      latestTerminationDate: [null],
      resubmissionDate: [null],
      contractNumber: [null],
    });
  }

  getBlankForm100(): FormGroup {
    return this.fb.group({
      id: [null],
      category: [null, Validators.required],
      refObjectId: [null, Validators.required],
      paid: [null],
      relevantForTaxes: [null],
      paymentAccount: [null], // added for saving selected payment account
      paymentAccountId: [null],
      paymentAccountType: [null],
      subCategory: [null],
      status: [null],
      accounting: [null],
      description: [null],
      costCenter1Id: [null],
      costCenter2Id: [null],
      processingUserIds: [[]], // this field we should always include on saving (backend need)
      documentTitle: [null],
      financialAssetId: [null],
    });
  }

  getBlankPartnerForm(): FormGroup {
    return this.fb.group({
      id: [null],
      company: [null, Validators.required],
      name: [null],
      email: [null, Validators.email],
      phone1: [null],
      phone2: [null],
      city: [null],
      zip: [null],
      street: [null],
      taxNo: [null],
      vatId: [null],
      vatId2: [null],
      notes: [null],
      bookingAccountId: [null],
      preferredIban: [null], // added custom control to handle preferred IBAN value
      bankConnections: this.fb.array([this.bankConnectionFormItem]),
      preferredBookingAccountId: [null],
    });
  }

  get bankConnectionFormItem(): FormGroup {
    return this.fb.group({
      iban: [null],
      aliasName: [null],
    });
  }

  setAccountingData(
    journalEntries: JournalEntry[],
    detailsFormGroup: FormGroup,
    sourceType: JournalEntrySourceType,
  ): void {
    const linesFormArray = detailsFormGroup.get('positions') as FormArray;
    linesFormArray.controls = [];

    if (!journalEntries?.length) {
      linesFormArray.push(this.getPaymentPosition(sourceType));
      return;
    }

    journalEntries.forEach((item, i) => {
      linesFormArray.push(this.getPaymentPosition(sourceType));
      const target = this.setJournalEntry(item);
      linesFormArray.at(i).patchValue(this.utils.removeEmptyFieldsFromObject(target));
      if (sourceType === JournalEntrySourceType.UPV) {
        linesFormArray.at(i).get('konto').setValidators(Validators.required);
      }
      this.checkJournalEntryStatus(linesFormArray, item, i);
    });
  }

  removeEmptyFieldsFromObject(target: unknown): unknown {
    return this.utils.removeEmptyFieldsFromObject(target);
  }

  createValueHash(value: unknown): number {
    let localVal = value;
    if (Array.isArray(value)) {
      localVal = value.map((val) => this.utils.removeEmptyFieldsFromObject(val));
    } else if (typeof value === 'object') {
      localVal = this.utils.removeEmptyFieldsFromObject(value);
    }

    return hash(localVal);
  }

  createValueHashIgnoringNestedArrayOrder(value): number {
    let localVal = value;
    if (Array.isArray(value)) {
      localVal = value.map((val) => this.createValueHashIgnoringNestedArrayOrder(val));
    } else if (typeof value === 'object') {
      localVal = this.utils.removeEmptyFieldsFromObject(value);
      localVal = Object.keys(localVal).reduce((acc, key) => {
        acc[key] = this.createValueHashIgnoringNestedArrayOrder(localVal[key]);
        return acc;
      }, {});
    }

    return hash(localVal);
  }

  getCurrentTaxQuotaByPreliminaryObject(
    refObjectId: number,
    preliminaryVatReturnDate: string | { year: string; month: string },
  ): number | null {
    return this.getCurrentTaxQuota(refObjectId, this.getPreliminaryVatReturnDate(preliminaryVatReturnDate));
  }

  getCurrentTaxQuota(refObjectId: number, preliminaryVatReturnDate: string): number | null {
    const taxQuotas = this.refObjectService.getRefObjectTaxDeductionQuotas(refObjectId);
    if (!taxQuotas) {
      return null;
    }
    return taxQuotas[preliminaryVatReturnDate] ?? null;
  }

  getAccountingData(
    form: { positions: string[]; accounting: { documentDate: null; currency: null } },
    sourceType: JournalEntrySourceType,
    refObjectId: number = null,
    partner = null,
    isReversed = false,
    category?: string,
    workflow = false,
  ): JournalEntry[] {
    let lineItems;
    let taxType;
    const positions = form.positions || [form];
    const { documentDate, currency } = form.accounting || { documentDate: null, currency: null };
    const journalEntries: JournalEntry[] = [];
    positions.forEach((item) => {
      const {
        id,
        netto,
        taxBookingAccountId,
        konto,
        ust = 0,
        gegenKonto,
        betrag,
        costCenter1Id,
        costCenter2Id,
        serviceDateStart,
        serviceDateEnd,
        bookingNote,
        belegfeld2,
        status,
        isRecurring,
        recurrences,
        period,
        executionDate,
        scheduledServiceDateStart,
        scheduledServiceDateEnd,
        vatType,
        paymentInstanceId,
      } = item;

      const preliminaryVatReturnDate = this.getPreliminaryVatReturnDate(item.preliminaryVatReturnDate);

      const creditBookingAccountId = isReversed ? gegenKonto : (partner?.bookingAccountId ?? gegenKonto);
      const debitBookingAccountId = isReversed ? (partner?.bookingAccountId ?? konto) : konto;
      const isReverseChargeBooking =
        this.accountService.isIdOfReverseChargeTaxAccountGroup(taxBookingAccountId);

      // depending on tax quotas ust could be deduced for particular period of time
      const currentVat =
        vatType === 'QUOTA' || !workflow
          ? this.getCurrentTaxQuota(refObjectId, preliminaryVatReturnDate)
          : this.accountService.getTaxTypeById(vatType)?.value;
      const taxQuotaIsExist = currentVat !== undefined;
      const ustNumber = this.calculateUStNumber(ust, betrag, netto);
      const ustFinal = this.calculateUStFinal(taxQuotaIsExist, currentVat, ustNumber);
      const ustDiff = this.calculateUStDiff(taxQuotaIsExist, refObjectId, ustFinal, ustNumber);

      const creditPositions = this.initPositionObject(netto, creditBookingAccountId);
      const debitPositions = this.initPositionObject(netto, debitBookingAccountId);

      const isReversedCharged = REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some(
        (tax) => tax.id === taxBookingAccountId,
      );

      this.correctAmountsUsingUst(
        debitPositions,
        creditPositions,
        ustNumber,
        sourceType,
        isReverseChargeBooking,
        ustDiff,
        isReversed,
      );

      if (taxBookingAccountId && !this.refObjectService.isRefObjectTypePerson(refObjectId)) {
        const positionsDescriptor = this.accountService.getTaxAccountPositionsByGroupId(
          taxBookingAccountId,
          !!currentVat,
          category,
          this.refObjectService.getRefObjectType(refObjectId),
        );

        if (positionsDescriptor) {
          if (positionsDescriptor.creditAccountNumber) {
            (isReversed ? debitPositions : creditPositions).push({
              amount: ustNumber ?? +ustNumber.toFixed(2),
              bookingAccountId: positionsDescriptor.creditAccountNumber,
            } as Position);
          }
          if (positionsDescriptor.debitAccountNumber) {
            (isReversed ? creditPositions : debitPositions).push({
              amount: ustFinal ?? +ustFinal.toFixed(2),
              bookingAccountId: positionsDescriptor.debitAccountNumber,
            } as Position);
          }
        }

        taxType = this.refObjectService.isRefObjectTypePerson(refObjectId)
          ? undefined
          : item.taxBookingAccountId;
      }

      if (sourceType === JournalEntrySourceType.UPV) {
        lineItems = {
          net: netto?.toFixed(2),
          taxAmount: ust?.toFixed(2),
          gross: isReversedCharged ? netto : (netto + ust)?.toFixed(2),
        };
      }

      journalEntries.push({
        sourceType,
        documentDate: this.formatDate(documentDate),
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
        preliminaryVatReturnDate,
        costCenter1Id,
        costCenter2Id,
        debitPositions: debitPositions.filter((position) => !!position.amount),
        creditPositions: creditPositions.filter((position) => !!position.amount),
        currency,
        id,
        status,
        refObjectId,
        bookingNote,
        belegfeld2,
        taxDeductionQuota: taxQuotaIsExist ? +currentVat / 100 : null,
        vatType,
        isRecurring,
        recurrences,
        period,
        executionDate: this.formatDate(executionDate),
        scheduledServiceDateStart: this.formatDate(scheduledServiceDateStart),
        scheduledServiceDateEnd: this.formatDate(scheduledServiceDateEnd),
        lineItemValues: lineItems,
        taxType,
        paymentInstanceId,
      } as JournalEntry);
    });

    return journalEntries;
  }

  initPositionObject(netto, bookingAccountId): Position[] {
    return [
      {
        amount: netto ? +netto.toFixed(2) : null,
        bookingAccountId,
      },
    ];
  }

  calculateTarget(isReversed, debitPositions, creditPositions) {
    return isReversed ? debitPositions : creditPositions;
  }

  calculateUStNumber(ust, betrag, netto) {
    return ust ? +ust.toFixed(2) : typeof betrag === 'string' ? +betrag - netto : betrag - netto;
  }

  calculateUStFinal(taxQuotaIsExist, currentVat, ustNumber) {
    return taxQuotaIsExist ? +((+currentVat / 100) * ustNumber).toFixed(2) : ustNumber;
  }

  calculateUStDiff(taxQuotaIsExist, refObjectId, ustFinal, ustNumber) {
    return taxQuotaIsExist && !this.refObjectService.isRefObjectTypePerson(refObjectId)
      ? +(ustNumber - ustFinal).toFixed(2)
      : ustFinal;
  }

  correctAmountsUsingUst(
    debitPositions,
    creditPositions,
    ustNumber,
    sourceType,
    isReverseChargeBooking,
    ustDiff,
    isReversed,
  ) {
    const target = this.calculateTarget(isReversed, debitPositions, creditPositions);
    const oppositeTarget = this.calculateTarget(!isReversed, debitPositions, creditPositions);
    if (sourceType !== JournalEntrySourceType.MANUAL_BOOKING) {
      if (!isReverseChargeBooking) {
        target[0].amount = Number((target[0].amount + ustNumber).toFixed(2));
        oppositeTarget[0].amount += ustDiff;
        oppositeTarget[0].amount = Number(oppositeTarget[0].amount.toFixed(2));
      } else {
        oppositeTarget[0].amount = Number((target[0].amount + ustDiff).toFixed(2));
      }
    }
  }

  private getTaxBookingAccountIndex(positions: Position[]): number {
    return positions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );
  }

  public getTaxBookingAccountGroupIdByJournalEntry(entry: JournalEntry): string | number {
    const { creditPositions, debitPositions } = entry;

    const debitIndex = this.getTaxBookingAccountIndex(debitPositions);
    const creditIndex = this.getTaxBookingAccountIndex(creditPositions);
    const taxAccountIndex = debitIndex > -1 ? debitIndex : creditIndex;
    if (taxAccountIndex > -1) {
      return this.accountService.getTaxAccountGroupIdByPositionAccountIds(
        debitPositions[taxAccountIndex]?.bookingAccountId,
        creditPositions[taxAccountIndex]?.bookingAccountId,
      );
    }
    return 0; // 0 is a value for 'none'('keine') option
  }

  setJournalEntry(entry: JournalEntry): JournalEntry {
    const {
      id,
      currency,
      documentDate,
      preliminaryVatReturnDate,
      serviceDateStart,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      creditPositions,
      debitPositions,
      bookingNote,
      belegfeld2,
      status,
      taxDeductionQuota,
    } = entry;

    let target = null;
    // allowing tax position to be at any place inside the debitPositions array
    const debitTaxAccountIndex = debitPositions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );
    const creditTaxAccountIndex = creditPositions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );
    if (debitTaxAccountIndex > -1) {
      target = debitPositions[debitTaxAccountIndex];
    } else if (creditTaxAccountIndex > -1) {
      target = creditPositions[creditTaxAccountIndex];
    }
    return {
      id,
      currency,
      documentDate,
      debitPositions: [],
      creditPositions: [],
      preliminaryVatReturnDate: this.setPreliminaryVatReturnDate(preliminaryVatReturnDate),
      serviceDateStart,
      sourceType: entry.sourceType,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      bookingNote,
      belegfeld2,
      netto: entry?.lineItemValues?.net || Math.min(debitPositions[0].amount, creditPositions[0].amount),
      konto: debitPositions[0].bookingAccountId,
      gegenKonto: creditPositions[0].bookingAccountId,
      taxBookingAccountId: entry?.taxType,
      ust: entry?.lineItemValues?.taxAmount ?? target?.amount ?? null,
      betrag: Number(
        entry?.lineItemValues?.gross ||
          (debitTaxAccountIndex > -1 ? debitPositions : creditPositions)
            .reduce((acc, val) => acc + val.amount, 0)
            .toFixed(2),
      ),
      status,
      taxDeductionQuota,
      vatType: entry.vatType,
      paymentInstanceId: entry.paymentInstanceId,
    };
  }

  setDefaultBookingFormValues(form: AbstractControl): void {
    form.patchValue({ currency: 'EUR' });
  }

  formatDate(date: string): string {
    return this.utils.ensureDateIsInString(date);
  }

  setPreliminaryVatReturnDate(date?: string | { year?: number; month?: Month }): {
    year: string;
    month: string | number;
  } {
    if (typeof date === 'string') {
      const [year, month] = date.split('-');
      if (YEARS_LIST.some((list) => list.value === year.toString())) {
        return { year, month };
      }
      return { year: null, month };
    }
    return { year: null, month: null };
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  getPreliminaryVatReturnDate(preliminaryVatReturnDate): string {
    if (!preliminaryVatReturnDate) {
      return null;
    }
    const { year, month } = preliminaryVatReturnDate;
    if (!year || !month) {
      return null;
    }
    return `${year}-${month}`;
  }

  checkJournalEntryStatus(linesFormArray: FormArray, item: JournalEntry, i: number): void {
    if (item.status === JournalEntryStatus.EXPORTED) {
      setTimeout(() => linesFormArray.at(i).disable(), 200);
    }
  }

  setPartnerBankConnections(partner: Partner, partnerForm: FormGroup): void {
    const bankConnectionsForm = partnerForm.get('bankConnections') as FormArray;
    if (!(partner?.bankConnections?.length && bankConnectionsForm)) {
      return;
    }
    bankConnectionsForm.controls = [];
    partner.bankConnections.forEach((item, index) => {
      bankConnectionsForm.push(this.bankConnectionFormItem);
      bankConnectionsForm.at(index).patchValue({
        iban: item.iban,
        aliasName: item.aliasName,
      });
    });
    const preferred = partner.bankConnections.find((item) => item.preferred);
    if (preferred) {
      const preferredIban = preferred.iban;
      partnerForm.patchValue({ preferredIban });
    }
  }

  getPartnerBankConnections(partnerForm: FormGroup): Partner {
    const partner = partnerForm.value;
    const bankConnectionsForm = partnerForm.get('bankConnections') as FormArray;
    if (bankConnectionsForm) {
      // filter duplicates and items without IBAN, replaced spaces
      const filteredConnections = bankConnectionsForm.value
        .filter((obj, pos, arr) => obj.iban && arr.map((mapObj) => mapObj.iban).indexOf(obj.iban) === pos)
        .map((x) => {
          const item = { ...x };
          item.iban = item?.iban.replace(/\s/g, '');
          return item;
        });
      // Set preferred value
      partner.bankConnections = filteredConnections;
      const preferredIban = partnerForm.get('preferredIban').value;
      if (preferredIban) {
        partner.bankConnections = filteredConnections.map((item) => {
          return {
            ...item,
            preferred: item.iban === preferredIban.replace(/\s/g, ''),
          };
        });
      }
    }
    return partner;
  }

  changeBookingTaxRate(taxBookingAccountId: string | number, bookingFormGroup: FormGroup): void {
    const account = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
    const taxRateValue = account?.value;
    const netto = bookingFormGroup.get('netto').value;
    if (netto) {
      const ust = this.bookingCalculationService.calculateUst(netto, taxRateValue);
      bookingFormGroup.get('ust').patchValue(ust);
    }
  }

  changeBookingNetto(netto: number, bookingFormGroup: FormGroup): void {
    const ust = bookingFormGroup.get('ust').value;
    bookingFormGroup.get('ust').patchValue(ust);
  }

  changeBookingTaxQuota(
    shouldApplyTaxQuota: boolean,
    bookingFormGroup: FormGroup,
    taxQuotaPercentage: number,
  ): void {
    if (shouldApplyTaxQuota) {
      if (taxQuotaPercentage === null || taxQuotaPercentage === undefined) {
        return;
      }
      const taxDeductionQuota = taxQuotaPercentage / 100;
      if (taxDeductionQuota === 0) {
        this.clearBookingTaxWhenQuotaIsZero(bookingFormGroup);
      }
    } else {
      bookingFormGroup.get('taxBookingAccountId').enable();
    }
  }

  clearBookingTaxWhenQuotaIsZero(bookingFormGroup: FormGroup): void {
    bookingFormGroup.get('taxBookingAccountId').patchValue(0);
    this.changeBookingTaxRate(0, bookingFormGroup);
    bookingFormGroup.get('taxBookingAccountId').disable();
  }

  handleBookingFieldsWhenQuotaIsChecked(taxDeductionQuota: number, bookingFormGroup: FormGroup): void {
    const taxBookingAccountId = bookingFormGroup.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
    const taxRate = account?.value;
    if (taxRate) {
      const netto = bookingFormGroup.get('netto').value;
      if (netto) {
        const ust = this.bookingCalculationService.calculateUst(netto, taxRate);
        const ustWithQuota = +(taxDeductionQuota * ust).toFixed(2);
        const ustDiff = +(ust - ustWithQuota).toFixed(2);

        bookingFormGroup.get('ust').patchValue(ustWithQuota);
        bookingFormGroup.get('netto').patchValue(+(netto + ustDiff).toFixed(2));
      }
    }
  }

  clearFormArray(formArray: FormArray): void {
    if (!formArray) {
      return;
    }
    while (formArray.length !== 1) {
      formArray.removeAt(0);
    }
  }

  validateAllFormFields(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof FormArray || control instanceof FormGroup) {
        this.validateAllFormFields(control);
      }
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      }
    });
  }

  resetAllEmptyFormFields(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof FormArray || control instanceof FormGroup) {
        this.resetAllEmptyFormFields(control);
      }
      if (control instanceof FormControl) {
        if (!control.value) {
          control.reset();
        }
      }
    });
  }

  prefillPreliminaryVatReturnDateByServiceDate(
    serviceDateStart: string,
    preliminaryVatReturnDate,
    preliminaryVatReturnDateFormCotrol: AbstractControl,
  ): void {
    if (!preliminaryVatReturnDate && serviceDateStart) {
      const newPreliminaryVatReturnDate = this.setPreliminaryVatReturnDate(serviceDateStart);
      preliminaryVatReturnDateFormCotrol.patchValue(newPreliminaryVatReturnDate);
    }
  }

  public getPositionFromJournalEntry(
    entry: JournalEntry,
    informationUnit: InformationUnit,
    paymentInstances: PaymentInstance[],
  ): JournalEntry {
    const sourceTypes = JournalEntrySourceType;
    const isReversed =
      informationUnit?.category === Categories.REVENUE_CONTRACT ||
      informationUnit?.category === Categories.OUTGOING_INVOICE;
    const {
      preliminaryVatReturnDate,
      paymentInstanceId,
      serviceDateStart,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      creditPositions,
      debitPositions,
      bookingNote,
      belegfeld2,
      documentDate,
      currency,
      id,
      sourceType,
    } = entry;

    let target = null;
    const paymentInstance = paymentInstances?.find((val) => val.id === paymentInstanceId);
    const isRecurring = paymentInstance?.type === PaymentInstanceTypes.SCHEDULED;
    const debitTaxAccountIndex = debitPositions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );
    const creditTaxAccountIndex = creditPositions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );
    if (debitTaxAccountIndex > -1) {
      target = debitPositions[debitTaxAccountIndex];
    } else if (creditTaxAccountIndex > -1) {
      target = creditPositions[creditTaxAccountIndex];
    }
    let position = {
      id,
      currency,
      paymentInstance,
      serviceDateStart,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      bookingNote,
      bookingDate: entry.bookingDate,
      belegfeld2,
      sourceType,
      paymentInstanceId,
      paymentInstanceGroupId: paymentInstanceId,
      paymentInstanceType: paymentInstance?.type,
      vatType: entry.vatType,
      ust: entry?.lineItemValues?.taxAmount ?? target?.amount ?? null,
      isRecurring,
      netto: entry?.lineItemValues?.net || Math.min(debitPositions[0].amount, creditPositions[0].amount),
      taxBookingAccountId: entry?.taxType || this.getTaxBookingAccountGroupIdByJournalEntry(entry),
      preliminaryVatReturnDate: this.setPreliminaryVatReturnDate(preliminaryVatReturnDate),
      documentDate: informationUnit?.accounting?.documentDate || documentDate,
      betrag: Number(
        entry?.lineItemValues?.gross ||
          (debitTaxAccountIndex > -1 ? debitPositions : creditPositions)
            .reduce((acc, val) => acc + val.amount, 0)
            .toFixed(2),
      ),
    } as JournalEntry;

    if (
      entry.sourceType === sourceTypes.MANUAL_BOOKING ||
      entry.sourceType === sourceTypes.MATCHING ||
      entry.sourceType === sourceTypes.TX_ASSIGN ||
      isReversed
    ) {
      position = { ...position, gegenKonto: +creditPositions[0].bookingAccountId };
    }
    if (!isReversed) {
      position = { ...position, konto: +debitPositions[0].bookingAccountId };
    }
    return position;
  }

  public createJornalEntryFromPosition(
    position,
    partner: Partner,
    refObjectId: number,
    infonUnit: InformationUnit,
  ): JournalEntry {
    let taxType;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { konto, gegenKonto, sourceType, taxBookingAccountId, ust, netto, betrag, ...newPostion } =
      position;
    const isReversed =
      infonUnit?.category === Categories.REVENUE_CONTRACT ||
      infonUnit?.category === Categories.OUTGOING_INVOICE;
    const creditBookingAccountId = isReversed ? gegenKonto : (partner?.bookingAccountId ?? gegenKonto);
    const debitBookingAccountId = isReversed ? (partner?.bookingAccountId ?? konto) : konto;
    const preliminaryVatReturnDate = this.getPreliminaryVatReturnDate(position.preliminaryVatReturnDate);
    const currentVat =
      position?.vatType === 'QUOTA'
        ? this.getCurrentTaxQuota(refObjectId, preliminaryVatReturnDate)
        : this.accountService.getTaxTypeById(position.vatType)?.value;
    const taxQuotaIsExist = currentVat !== 0;
    // eslint-disable-next-line no-nested-ternary
    const ustNumber = this.calculateUStNumber(ust, betrag, netto);
    const ustFinal =
      position?.vatType && taxQuotaIsExist ? +((+currentVat / 100) * ust).toFixed(2) : ustNumber;
    const ustDiff = this.calculateUStDiff(taxQuotaIsExist, refObjectId, ustFinal, ustNumber);
    const isReverseChargeBooking =
      this.accountService.isIdOfReverseChargeTaxAccountGroup(taxBookingAccountId);

    const creditPositions = this.initPositionObject(position.netto, creditBookingAccountId);
    const debitPositions = this.initPositionObject(position.netto, debitBookingAccountId);

    this.correctAmountsUsingUst(
      debitPositions,
      creditPositions,
      ustNumber,
      sourceType,
      isReverseChargeBooking,
      ustDiff,
      isReversed,
    );

    if (taxBookingAccountId && !this.refObjectService.isRefObjectTypePerson(refObjectId)) {
      const positionsDescriptor = this.accountService.getTaxAccountPositionsByGroupId(
        taxBookingAccountId,
        !!currentVat,
        infonUnit?.category,
        this.refObjectService.getRefObjectType(refObjectId),
      );

      if (positionsDescriptor) {
        if (positionsDescriptor.creditAccountNumber) {
          (isReversed ? debitPositions : creditPositions).push({
            amount: ustNumber ?? +ustNumber.toFixed(0),
            bookingAccountId: positionsDescriptor.creditAccountNumber,
          } as Position);
        }
        if (positionsDescriptor.debitAccountNumber) {
          (isReversed ? creditPositions : debitPositions).push({
            amount: ustFinal ?? +ustFinal.toFixed(0),
            bookingAccountId: positionsDescriptor.debitAccountNumber,
          } as Position);
        }
      }
      taxType = taxBookingAccountId;
    }
    let journalEntry = {
      ...newPostion,
      sourceType,
      refObjectId,
      taxType,
      taxDeductionQuota: taxQuotaIsExist ? +currentVat / 100 : null,
      creditPositions: [...creditPositions],
      debitPositions: [...debitPositions],
      documentDate: this.utils.dateToStringOfYearAndMonthAndDay(position.documentDate),
      serviceDateEnd: this.utils.dateToStringOfYearAndMonthAndDay(position?.serviceDateEnd),
      serviceDateStart: this.utils.dateToStringOfYearAndMonthAndDay(position?.serviceDateStart),
      preliminaryVatReturnDate: this.getPreliminaryVatReturnDate(position?.preliminaryVatReturnDate),
    };
    if (sourceType === JournalEntrySourceType.UPV) {
      journalEntry = {
        ...journalEntry,
        lineItemValues: {
          net: position?.netto?.toFixed(2),
          taxAmount: position?.ust?.toFixed(2),
          gross:
            typeof position?.betrag === 'string'
              ? Number(position?.betrag)?.toFixed(2)
              : position?.betrag?.toFixed(2),
        },
      };
    }
    return journalEntry;
  }
}
