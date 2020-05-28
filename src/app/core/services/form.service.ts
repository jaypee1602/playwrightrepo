import {JournalEntry, Position, JournalEntrySourceType} from '@app/core/models';
import {Injectable} from '@angular/core';
import {FormBuilder, Validators, FormArray, FormGroup} from '@angular/forms';
import {TAX_LIST} from '@app/constants';
import {UtilsService} from '@app/core/services/utils.service';

@Injectable({
  providedIn: 'root'
})
export class FormService {

  constructor(
    private fb: FormBuilder,
    private utils: UtilsService
  ) { }

  getPaymentPosition() {
    return this.fb.group({
      id: [null],
      konto: [null, Validators.required],
      kontoName: [null],
      netto: [null, [Validators.required, Validators.min(0.1)]],
      taxRate: this.fb.group({
        account: [null],
        name: [null]
      }),
      costCenter1Id: this.fb.group({
        id: [null],
        name: [null]
      }),
      costCenter2Id: this.fb.group({
        id: [null],
        name: [null]
      }),
      ust: [{value: null, disabled: true}],
      betrag: [null],
      bookingNote1: [null],
      bookingNote2: [null]
    });
  }

  getBlankDetailsForm(noStartDate?: boolean) {
    return this.fb.group({
      billNumber: [null],
      bookingDate: [null],
      serviceDateStart: [null, noStartDate ? null : Validators.required],
      serviceDateEnd: [null],
      refObjectId: [null],
      currency: ['EUR', Validators.required],
      positions: this.fb.array([
        this.getPaymentPosition()
      ])
    });
  }

  getBlankForm100() {
    return this.fb.group({
      id: [null],
      category: [null, Validators.required],
      refObjectId: [null, Validators.required],
      paid: [null],
      paymentAccountId: [null], // added for handle saving 'bankAccountId' and 'cashBookId'
      bankAccountId: [null],
      cashBookId: [null],
      subCategory: [null],
      status: [null],
      accounting: [null],
      description: [null]
    });
  }

  getBlankForm150() {
    return this.fb.group({
      partnerId: [null, Validators.required],
      creditorId: [null],
      debtorId: [null],
      partner: this.fb.group({
        id: [null],
        name: [null, Validators.required],
        companyName: [null],
        vatId: [null],
        taxId: [null],
        address: this.fb.group({
          addressLine1: [null],
          addressLine2: [null],
          city: [null],
          zip: [null],
          county: [null],
          country: [null]
        }),
      })
    });
  }

  setAccountingData(journalEntries, detailsFormGroup: FormGroup) {
    const linesFormArray = detailsFormGroup.get('positions') as FormArray;
    if (!(journalEntries && journalEntries.length)) {
      linesFormArray.controls = [];
      linesFormArray.push(this.getPaymentPosition());
      return;
    }
    const serviceDateStart = journalEntries[0].creditPositions[0].serviceDateStart;
    const serviceDateEnd = journalEntries[0].creditPositions[0].serviceDateEnd;
    const bookingDate = journalEntries[0].bookingDate;
    const refObjectId = journalEntries[0].refObjectId;

    detailsFormGroup.patchValue({serviceDateStart, serviceDateEnd, bookingDate, refObjectId});
    linesFormArray.controls = [];
    journalEntries.forEach((item, i) => {
      linesFormArray.push(this.getPaymentPosition());
      linesFormArray.at(i).patchValue({
        id: item.id,
        konto: item.debitPositions[0].account.accountNumber,
        netto: item.debitPositions[0].amount,
        betrag: item.creditPositions[0].amount,
        costCenter1Id: {
          id: item.costCenter1Id,
        },
        costCenter2Id: {
          id: item.costCenter2Id,
        },
        taxRate: {
          account: item.debitPositions[1] ? item.debitPositions[1].account.accountNumber : null,
          name: item.debitPositions[1] ? TAX_LIST.find(tax => tax.account === item.debitPositions[1].account.accountNumber).name : null
        },
        ust: item.debitPositions[1] && item.debitPositions[1].amount || null,
        currency: item.currency,
        bookingNote1: item.creditPositions[0].bookingNote1,
        bookingNote2: item.creditPositions[0].bookingNote2
      });

      if (item.debitPositions[1] && item.debitPositions[1].account.accountNumber) {
        linesFormArray.at(i).get('ust').enable();
      }
    });
  }

  getAccountingData(form, partnerAccount = null, sourceType: JournalEntrySourceType = null) {
    const {bookingDate, serviceDateStart, serviceDateEnd, currency, refObjectId, positions} = form;
    const journalEntries: JournalEntry[] = [];

    positions.forEach(item => {
      const creditPositions = [{
        amount: item.betrag,
        account: partnerAccount,
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
        bookingNote1: item.bookingNote1,
        bookingNote2: item.bookingNote2
      }] as Position[];

      let debitPositions;
      const debitPositionLeft = {
        amount: item.netto ? +item.netto.toFixed(2) : null,
        account: item.konto,
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
        bookingNote1: item.bookingNote1,
        bookingNote2: item.bookingNote2
      };
      if (item.taxRate && item.taxRate.account) {
        const debitPositionRight = {
          amount: item.ust && +item.ust.toFixed(2),
          account: item.taxRate.account,
          serviceDateStart: this.formatDate(serviceDateStart),
          serviceDateEnd: this.formatDate(serviceDateEnd)
        };
        debitPositions = [debitPositionLeft, debitPositionRight];
      } else {
        debitPositions = [debitPositionLeft];
      }

      journalEntries.push({
        sourceType,
        bookingDate: this.formatDate(bookingDate),
        costCenter1Id: item.costCenter1Id && item.costCenter1Id.id,
        costCenter2Id: item.costCenter2Id && item.costCenter2Id.id,
        debitPositions,
        creditPositions,
        currency,
        refObjectId,
        id: item.id
      });
    });

    return journalEntries;
  }

  private formatDate(date) {
    return this.utils.ensureDateIsInString(date);
  }

}
