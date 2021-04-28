import { Injectable } from '@angular/core';
import { FormBuilder, Validators, FormArray, FormGroup } from '@angular/forms';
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

@Injectable({
  providedIn: 'root',
})
export class FormService {
  constructor(private fb: FormBuilder, private utils: UtilsService, private accountService: AccountService) {}

  getPaymentPosition(schedulerMode?: boolean) {
    return this.fb.group({
      id: [null],
      konto: [null, Validators.required],
      netto: [null, [Validators.required, Validators.min(0.1)]],
      taxBookingAccountId: [null],
      costCenter1Id: [null],
      costCenter2Id: [null],
      ust: [{ value: null, disabled: true }],
      betrag: [null],
      bookingNote1: [null],
      bookingNote2: [null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null, schedulerMode ? null : Validators.required],
        month: [null, schedulerMode ? null : Validators.required],
      }),
      serviceDateStart: [null, schedulerMode ? null : Validators.required],
      serviceDateEnd: [null],
      isAdvanced: [false], // added for handling 'advanced' position fields
      status: [null],
    });
  }

  getBlankDetailsForm(schedulerMode?: boolean) {
    // TODO: check if we need commented fields here
    return this.fb.group({
      // invoiceNumber: [null],
      accounting: this.fb.group({
        // dueDate: [null],
        documentDate: [null],
        preliminaryVatReturnDate: this.fb.group({
          year: [null],
          month: [null],
        }),
        // serviceDateStart: [null],
        // serviceDateEnd: [null],
        currency: ['EUR'],
      }),
      positions: this.fb.array([this.getPaymentPosition(schedulerMode)]),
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

    const form = this.getBlankDetailsForm();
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

  getBlankBookingForm() {
    return this.fb.group({
      id: [null],
      documentDate: [null, Validators.required],
      konto: [null, Validators.required],
      gegenKonto: [null, Validators.required],
      netto: [null, [Validators.required, Validators.min(0.1)]],
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      bookingNote1: [null],
      bookingNote2: [null],
      currency: [null],
      taxBookingAccountId: [null],
      ustAmount: [{ value: null, disabled: true }],
      costCenter1Id: [null],
      costCenter2Id: [null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null, Validators.required],
        month: [null, Validators.required],
      }),
    });
  }

  get bankConnectionFormItem() {
    return this.fb.group({
      iban: [null],
      aliasName: [null],
    });
  }

  setAccountingData(journalEntries, detailsFormGroup: FormGroup) {
    const linesFormArray = detailsFormGroup.get('positions') as FormArray;

    linesFormArray.controls = [];

    if (!(journalEntries && journalEntries.length)) {
      linesFormArray.push(this.getPaymentPosition());
      return;
    }

    journalEntries.forEach((item, i) => {
      linesFormArray.push(this.getPaymentPosition());
      const debitPositions = item.debitPositions || [{}];
      const creditPositions = item.creditPositions || [{}];
      const target = {
        id: item.id,
        konto: debitPositions[0].bookingAccountId,
        netto: debitPositions[0].amount,
        betrag: debitPositions.reduce((acc, position) => acc + position.amount, 0),
        costCenter1Id: item.costCenter1Id,
        costCenter2Id: item.costCenter2Id,
        preliminaryVatReturnDate: this.setPreliminaryVatReturnDate(item.preliminaryVatReturnDate),
        taxBookingAccountId: this.getTaxBookingAccountGroupIdByJournalEntry(item),
        ust: debitPositions[1] && debitPositions[1].amount,
        currency: item.currency,
        bookingNote1: creditPositions[0].bookingNote1,
        bookingNote2: creditPositions[0].bookingNote2,
        serviceDateStart: item.serviceDateStart,
        serviceDateEnd: item.serviceDateEnd,
        status: item.status,
      };
      linesFormArray.at(i).patchValue(this.utils.removeEmptyFieldsFromObject(target));

      this.checkJournalEntryStatus(linesFormArray, item, i);
      this.checkUstAmountState(linesFormArray, item, i);
    });
  }

  getAccountingData(form, partner = null, sourceType: JournalEntrySourceType = null) {
    const { positions } = form;
    if (!positions) {
      return [];
    }
    const { documentDate, currency } = form.accounting;
    const journalEntries: JournalEntry[] = [];

    positions.forEach((item) => {
      const { taxBookingAccountId, bookingNote1, bookingNote2, ust } = item;

      const baseObject = {
        bookingNote1,
        bookingNote2,
      };
      const creditPositions = [
        {
          amount: this.accountService.isIdOfReverseChargeTaxAccountGroup(taxBookingAccountId)
            ? item.netto
            : item.betrag,
          bookingAccountId: partner?.bookingAccountId,
          ...baseObject,
        },
      ] as Position[];

      const debitPositions = [
        {
          amount: item.netto ? +item.netto.toFixed(2) : null,
          bookingAccountId: item.konto,
          ...baseObject,
        },
      ] as Position[];

      if (taxBookingAccountId) {
        const positionsDescriptor = this.accountService.getTaxAccountPositionsByGroupId(taxBookingAccountId);
        if (positionsDescriptor) {
          if (positionsDescriptor.creditAccountNumber) {
            creditPositions.push({
              ...baseObject,
              bookingAccountId: positionsDescriptor.creditAccountNumber,
              amount: +ust.toFixed(2),
            } as Position);
          }
          if (positionsDescriptor.debitAccountNumber) {
            debitPositions.push({
              ...baseObject,
              bookingAccountId: positionsDescriptor.debitAccountNumber,
              amount: +ust.toFixed(2),
            } as Position);
          }
        }
      }

      journalEntries.push({
        sourceType,
        documentDate: this.formatDate(documentDate),
        serviceDateStart: this.formatDate(item.serviceDateStart),
        serviceDateEnd: this.formatDate(item.serviceDateEnd),
        preliminaryVatReturnDate: this.getPreliminaryVatReturnDate(item.preliminaryVatReturnDate),
        costCenter1Id: item.costCenter1Id,
        costCenter2Id: item.costCenter2Id,
        debitPositions,
        creditPositions,
        currency,
        id: item.id,
        status: item.status,
      });
    });

    return journalEntries;
  }

  private getTaxBookingAccountGroupIdByJournalEntry(entry: JournalEntry): string | number {
    const { creditPositions, debitPositions } = entry;

    const taxAccountIndex = debitPositions?.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );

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
    } = entry;

    let netto;
    let ustAmount;

    // allowing tax position to be at any place inside the debitPositions array
    const taxAccountIndex = debitPositions.findIndex((position) =>
      this.accountService.isIdBelongToTaxAccount(position.bookingAccountId),
    );

    if (taxAccountIndex > -1) {
      netto = debitPositions[0].amount;
      ustAmount = debitPositions[taxAccountIndex].amount;
    } else {
      netto = creditPositions[0].amount;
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
      netto,
      konto: debitPositions[0].bookingAccountId,
      gegenKonto: creditPositions[0].bookingAccountId,
      taxBookingAccountId: this.getTaxBookingAccountGroupIdByJournalEntry(entry),
      ustAmount,
    };
  }

  getJournalEntry(form: FormGroup, ust: number): JournalEntry {
    if (!form.valid) return null;

    const {
      id,
      netto,
      taxBookingAccountId,
      konto,
      gegenKonto,
      costCenter1Id,
      costCenter2Id,
      serviceDateStart,
      serviceDateEnd,
      documentDate,
      currency,
      bookingNote1,
      bookingNote2,
      preliminaryVatReturnDate,
    } = form.getRawValue();

    const debitPositions: Position[] = [];
    const creditPositions: Position[] = [];

    const baseObject = {
      bookingNote1,
      bookingNote2,
    };

    debitPositions.push({
      ...baseObject,
      bookingAccountId: konto,
      amount: netto,
    } as Position);
    creditPositions.push({
      ...baseObject,
      bookingAccountId: gegenKonto,
      amount: this.accountService.isIdOfReverseChargeTaxAccountGroup(taxBookingAccountId)
        ? netto
        : +(netto + ust).toFixed(2),
    } as Position);

    if (taxBookingAccountId) {
      const positionsDescriptor = this.accountService.getTaxAccountPositionsByGroupId(taxBookingAccountId);
      if (positionsDescriptor) {
        if (positionsDescriptor.creditAccountNumber) {
          creditPositions.push({
            ...baseObject,
            bookingAccountId: positionsDescriptor.creditAccountNumber,
            amount: +ust.toFixed(2),
          } as Position);
        }
        if (positionsDescriptor.debitAccountNumber) {
          debitPositions.push({
            ...baseObject,
            bookingAccountId: positionsDescriptor.debitAccountNumber,
            amount: +ust.toFixed(2),
          } as Position);
        }
      }
    }

    return {
      id,
      documentDate: this.formatDate(documentDate),
      serviceDateStart: this.formatDate(serviceDateStart),
      serviceDateEnd: this.formatDate(serviceDateEnd),
      preliminaryVatReturnDate: this.getPreliminaryVatReturnDate(preliminaryVatReturnDate),
      costCenter1Id,
      costCenter2Id,
      currency,
      debitPositions,
      creditPositions,
      sourceType: JournalEntrySourceType.MANUAL_BOOKING,
    } as JournalEntry;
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
      const ustAmount = +(netto * (taxRateValue || 0)).toFixed(2);
      bookingFormGroup.get('ustAmount').patchValue(ustAmount);
    }
  }

  changeBookingNetto(netto: number, bookingFormGroup: FormGroup) {
    const taxBookingAccountId = bookingFormGroup.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
    const taxRateValue = account && account.value;
    let ustAmount;
    if (account && account.id !== 1400) {
      ustAmount = +(netto * taxRateValue).toFixed(2);
    } else {
      ustAmount = bookingFormGroup.get('ustAmount').value;
    }
    bookingFormGroup.get('ustAmount').patchValue(ustAmount);
  }

  checkBookingUstAmountState(taxBookingAccountId: number, bookingFormGroup: FormGroup) {
    if (taxBookingAccountId) {
      bookingFormGroup.controls.ustAmount.enable();
    } else {
      bookingFormGroup.controls.ustAmount.patchValue(null);
      bookingFormGroup.controls.ustAmount.disable();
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
}
