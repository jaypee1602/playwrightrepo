import { hash } from 'hash-it';
import { Injectable } from '@angular/core';
import { FormBuilder, Validators, FormArray, FormGroup, FormControl } from '@angular/forms';
import { UtilsService } from '@app/core/services/utils.service';
import {
  JournalEntry,
  Position,
  JournalEntrySourceType,
  JournalEntryStatus,
  LineItem,
  LineItemList,
} from '@app/core/models';
import { TaxAccountsNumbers } from '@app/constants';
import { AccountService } from './accounts.service';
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
  ) {}

  getPaymentPosition(sourceType: JournalEntrySourceType) {
    return this.fb.group(this.getPaymentPositionData(sourceType));
  }

  private getPaymentPositionData(sourceType: JournalEntrySourceType) {
    const isScheduled = sourceType === JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS;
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
      ust: [{ value: null, disabled: true }],
      betrag: [null],
      bookingNote1: [null],
      bookingNote2: [null],
      preliminaryVatReturnDate: isManualBooking
        ? [null]
        : this.fb.group({
            year: [null, isScheduled ? null : Validators.required],
            month: [null, isScheduled ? null : Validators.required],
          }),
      serviceDateStart: [null, isScheduled ? null : Validators.required],
      serviceDateEnd: [null],
      shouldApplyTaxQuota: [false],
      isAdvanced: [false], // added for handling 'advanced' position fields
      status: [null],
    };
  }

  getBlankDetailsForm(sourceType: JournalEntrySourceType, flatMode = false) {
    const isManualBooking = sourceType === JournalEntrySourceType.MANUAL_BOOKING;
    const accounting = this.fb.group({
      documentDate: [null, isManualBooking ? Validators.required : null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null, isManualBooking ? Validators.required : null],
        month: [null, isManualBooking ? Validators.required : null],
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
          positions: this.fb.array([this.getPaymentPosition(sourceType)]),
        });
  }

  private prePopulatePosition({ amount, amountExVat, title, vatAmount }: LineItemList) {
    let taxBookingAccountId;

    if (vatAmount) {
      const percent = (vatAmount / amountExVat).toFixed(2);

      if (percent === '0.19') {
        taxBookingAccountId = TaxAccountsNumbers['19%'];
      } else if (percent === '0.07') {
        taxBookingAccountId = TaxAccountsNumbers['7%'];
      } else {
        taxBookingAccountId = TaxAccountsNumbers.eigene;
      }
    }

    return {
      betrag: amount / 100,
      netto: amountExVat / 100,
      bookingNote1: title,
      ust: vatAmount ? vatAmount / 100 : null,
      taxBookingAccountId,
    };
  }

  getPrePopulatedDetailsForm(lineItems: LineItem[]) {
    const flattedArray: LineItemList[] = lineItems.reduce(
      (acc, { lineItemList }) => [...acc, ...lineItemList],
      [],
    );

    const positions = flattedArray.map((lineItemList) => this.prePopulatePosition(lineItemList));
    const form = this.getBlankDetailsForm(JournalEntrySourceType.UPV);
    const linesFormArray = form.get('positions') as FormArray;
    linesFormArray.patchValue(positions);

    return form;
  }

  getBlankDetailsAccounting() {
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

  getBlankContract() {
    return this.fb.group({
      latestTerminationDate: [null],
      resubmissionDate: [null],
      contractNumber: [null],
    });
  }

  getBlankForm100() {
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
    });
  }

  getBlankForm150() {
    return this.fb.group({
      partnerId: [null, Validators.required],
      partner: this.getBlankPartnerForm(),
    });
  }

  getBlankPartnerForm() {
    return this.fb.group({
      id: [null],
      company: [null, Validators.required],
      name: [null],
      email: [null],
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
    });
  }

  get bankConnectionFormItem() {
    return this.fb.group({
      iban: [null],
      aliasName: [null],
    });
  }

  setAccountingData(
    journalEntries: JournalEntry[],
    detailsFormGroup: FormGroup,
    sourceType: JournalEntrySourceType,
  ) {
    const linesFormArray = detailsFormGroup.get('positions') as FormArray;

    linesFormArray.controls = [];

    if (!(journalEntries && journalEntries.length)) {
      linesFormArray.push(this.getPaymentPosition(sourceType));
      return;
    }

    journalEntries.forEach((item, i) => {
      linesFormArray.push(this.getPaymentPosition(sourceType));
      const target = this.setJournalEntry(item);
      linesFormArray.at(i).patchValue(this.utils.removeEmptyFieldsFromObject(target));

      this.checkJournalEntryStatus(linesFormArray, item, i);
      this.checkUstAmountState(linesFormArray, item, i);
    });
  }

  removeEmptyFieldsFromObject(target: Object) {
    return this.utils.removeEmptyFieldsFromObject(target);
  }

  createValueHash(value): number {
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
      localVal = value.sort().map((val) => this.createValueHashIgnoringNestedArrayOrder(val));
    } else if (typeof value === 'object') {
      localVal = this.utils.removeEmptyFieldsFromObject(value);
      localVal = Object.keys(localVal).reduce((acc, key) => {
        acc[key] = this.createValueHashIgnoringNestedArrayOrder(localVal[key]);
        return acc;
      }, {});
    }

    return hash(localVal);
  }

  getCurrentTaxQuoteByPreliminaryObject(refObjectId: number, preliminaryVatReturnDate: Object) {
    return this.getCurrentTaxQuote(refObjectId, this.getPreliminaryVatReturnDate(preliminaryVatReturnDate));
  }

  getCurrentTaxQuote(refObjectId: number, preliminaryVatReturnDate: string) {
    const taxQuotas = this.refObjectService.getRefObjectTaxDeductionQuotas(refObjectId);
    if (!taxQuotas) {
      return null;
    }
    return taxQuotas[preliminaryVatReturnDate] || null;
  }

  getAccountingData(
    form,
    sourceType: JournalEntrySourceType,
    refObjectId: number = null,
    partner = null,
    isReversed = false,
  ): JournalEntry[] {
    const positions = form.positions || [form];
    const { documentDate, currency } = form.accounting;
    const journalEntries: JournalEntry[] = [];

    positions.forEach((item) => {
      const {
        id,
        netto,
        taxBookingAccountId,
        konto,
        ust = 0,
        gegenKonto,
        costCenter1Id,
        costCenter2Id,
        serviceDateStart,
        serviceDateEnd,
        bookingNote1,
        bookingNote2,
        accounting,
        status,
        shouldApplyTaxQuota,
      } = item;

      const baseObject = {
        bookingNote1,
        bookingNote2,
      };

      const preliminaryVatReturnDate =
        sourceType === JournalEntrySourceType.UPV ||
        sourceType === JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS
          ? this.getPreliminaryVatReturnDate(item.preliminaryVatReturnDate)
          : this.getPreliminaryVatReturnDate(accounting.preliminaryVatReturnDate);

      const creditBookingAccountId = isReversed ? gegenKonto : partner?.bookingAccountId ?? gegenKonto;
      const debitBookingAccountId = isReversed ? partner?.bookingAccountId ?? konto : konto;

      const isReverseChargeBooking = this.accountService.isIdOfReverseChargeTaxAccountGroup(
        taxBookingAccountId,
      );

      // depending on tax quotas ust could be deduced for particular period of time
      const currentTaxQuote = this.getCurrentTaxQuote(refObjectId, preliminaryVatReturnDate);
      const taxQuoteIsExist = currentTaxQuote !== null && shouldApplyTaxQuota;
      const ustFinal = taxQuoteIsExist ? +((currentTaxQuote / 100) * ust).toFixed(2) : +ust?.toFixed(2);
      const ustDiff = taxQuoteIsExist ? +(ust - ustFinal).toFixed(2) : ustFinal;

      const creditPositions = [
        {
          ...baseObject,
          amount: netto ? +netto.toFixed(2) : null,
          bookingAccountId: creditBookingAccountId,
        },
      ] as Position[];

      const debitPositions = [
        {
          ...baseObject,
          amount: netto ? +netto.toFixed(2) : null,
          bookingAccountId: debitBookingAccountId,
        },
      ] as Position[];

      // we patching amount if there is some ust
      if (!isReverseChargeBooking && ust) {
        const target = isReversed ? debitPositions : creditPositions;
        target[0] = {
          ...target[0],
          amount: +(target[0].amount + ust).toFixed(2),
        };
      }

      if (taxBookingAccountId) {
        const positionsDescriptor = this.accountService.getTaxAccountPositionsByGroupId(taxBookingAccountId);
        if (positionsDescriptor) {
          if (positionsDescriptor.creditAccountNumber) {
            (isReversed ? debitPositions : creditPositions).push({
              ...baseObject,
              bookingAccountId: positionsDescriptor.creditAccountNumber,
              amount: isReverseChargeBooking ? +ust.toFixed(2) : ustFinal,
            } as Position);
          }
          if (positionsDescriptor.debitAccountNumber) {
            (isReversed ? creditPositions : debitPositions).push({
              ...baseObject,
              bookingAccountId: positionsDescriptor.debitAccountNumber,
              amount: ustFinal,
            } as Position);
          }
        }
      }

      if (ustDiff && taxQuoteIsExist) {
        const target = isReversed ? creditPositions : debitPositions;
        target[0] = {
          ...target[0],
          amount: +(target[0].amount + ustDiff).toFixed(2),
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
      } as JournalEntry);
    });

    return journalEntries;
  }

  private getTaxBookingAccountIndex(positions: Position[]): number {
    return positions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );
  }

  private getTaxBookingAccountGroupIdByJournalEntry(entry: JournalEntry): string | number {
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
    return null;
  }

  setJournalEntry(entry: JournalEntry) {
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
      status,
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
      preliminaryVatReturnDate: this.setPreliminaryVatReturnDate(preliminaryVatReturnDate),
      serviceDateStart,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      bookingNote1: creditPositions[0].bookingNote1,
      bookingNote2: creditPositions[0].bookingNote2,
      netto: Math.min(debitPositions[0].amount, creditPositions[0].amount),
      konto: debitPositions[0].bookingAccountId,
      gegenKonto: creditPositions[0].bookingAccountId,
      taxBookingAccountId: this.getTaxBookingAccountGroupIdByJournalEntry(entry),
      ust: target?.amount ?? null,
      betrag: (debitTaxAccountIndex > -1 ? debitPositions : creditPositions).reduce(
        (acc, position) => acc + position.amount,
        0,
      ),
      status,
    };
  }

  setDefaultBookingFormValues(form) {
    form.patchValue({ currency: 'EUR' });
    form.get('preliminaryVatReturnDate').patchValue(this.getCurrYearMonth());
  }

  formatDate(date) {
    return this.utils.ensureDateIsInString(date);
  }

  setPreliminaryVatReturnDate(date?) {
    if (typeof date === 'string') {
      const [year, month] = date.split('-');
      return {
        year,
        month,
      };
    }
    return this.getCurrYearMonth();
  }

  getPreliminaryVatReturnDate(preliminaryVatReturnDate) {
    const { year, month } = preliminaryVatReturnDate;
    if (preliminaryVatReturnDate && (!year || !month)) {
      return null;
    }
    return `${year}-${month}`;
  }

  getCurrYearMonth() {
    const currentDate = new Date();
    return {
      year: currentDate.getFullYear().toString(),
      month: `0${currentDate.getMonth() + 1}`.slice(-2),
    };
  }

  checkUstAmountState(linesFormArray, item, i) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      const debitPositions = item.debitPositions || [];
      if (
        debitPositions[1] &&
        debitPositions[1].bookingAccountId &&
        item.status !== JournalEntryStatus.EXPORTED
      ) {
        linesFormArray.at(i).get('ust').enable();
      } else {
        linesFormArray.at(i).get('ust').disable();
      }
    }, 200);
  }

  checkJournalEntryStatus(linesFormArray, item, i) {
    if (item.status === JournalEntryStatus.EXPORTED) {
      setTimeout(() => linesFormArray.at(i).disable(), 200);
    }
  }

  setPartnerBankConnections(partner, partnerForm: FormGroup) {
    const bankConnectionsForm = partnerForm.get('bankConnections') as FormArray;
    if (!(partner && partner.bankConnections.length && bankConnectionsForm)) {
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

  getPartnerBankConnections(partnerForm: FormGroup) {
    const partner = partnerForm.value;
    const bankConnectionsForm = partnerForm.get('bankConnections') as FormArray;
    if (bankConnectionsForm) {
      // filter duplicates and items without IBAN, replaced spaces
      const filteredConnections = bankConnectionsForm.value.filter(
        (obj, pos, arr) =>
          obj.iban && arr.map((mapObj) => mapObj.iban.replace(/\s/g, '')).indexOf(obj.iban) === pos,
      );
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

  changeBookingTaxRate(taxBookingAccountId, bookingFormGroup) {
    const account = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
    const taxRateValue = account?.value;
    const netto = bookingFormGroup.get('netto').value;
    if (netto) {
      const ust = +(netto * (taxRateValue || 0)).toFixed(2);
      bookingFormGroup.get('ust').patchValue(ust);
    }
  }

  changeBookingNetto(netto: number, bookingFormGroup: FormGroup) {
    const taxBookingAccountId = bookingFormGroup.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
    const taxRateValue = account && account.value;
    let ust;
    if (account && account.id !== 1400) {
      ust = +(netto * taxRateValue).toFixed(2);
    } else {
      ust = bookingFormGroup.get('ust').value;
    }
    bookingFormGroup.get('ust').patchValue(ust);
  }

  checkBookingUstAmountState(taxBookingAccountId: number, bookingFormGroup: FormGroup) {
    if (taxBookingAccountId) {
      bookingFormGroup.controls.ust.enable();
    } else {
      bookingFormGroup.controls.ust.patchValue(null);
      bookingFormGroup.controls.ust.disable();
    }
  }

  clearFormArray(formArray: FormArray) {
    if (!formArray) {
      return;
    }
    while (formArray.length !== 1) {
      formArray.removeAt(0);
    }
  }

  validateAllFormFields(formGroup: FormGroup | FormArray) {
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

  resetAllEmptyFormFields(formGroup: FormGroup | FormArray) {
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
}
