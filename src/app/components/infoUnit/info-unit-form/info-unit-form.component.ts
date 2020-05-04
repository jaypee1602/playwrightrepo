import {Component, OnInit, Input, Output, EventEmitter, OnDestroy, ViewChild, ElementRef} from '@angular/core';
import {FormGroup, FormBuilder, FormControl, Validators, FormArray} from '@angular/forms';
import Debounce from 'debounce-decorator';
import {Subscription} from 'rxjs';
import {MatButton} from '@angular/material';
import {InfoUnitService, InfoUnitPermissionsService} from '@app/core/services';
import {Account, InformationUnit, PaymentAccount, Partner, RefObject, PartnerType} from '@app/core/models';
import {CATEGORIES_LABELS} from '@app/constants';

@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss']
})
export class InfoUnitFormComponent implements OnInit, OnDestroy {

  _infoUnit: InformationUnit;
  isMultipleForm = false;
  formGroup: FormGroup;
  formGroup100: FormGroup;
  formGroup150: FormGroup;
  formGroup200: FormGroup;
  cost1 = null;
  cost2 = null;
  isPartnerNameExist = false;
  refObjectName = '';
  paymentMethod: PaymentAccount;
  totalNetto: number | null;
  isPartners = true;
  isBookingIds = false;
  isJournalEntries = false;
  partnerType = PartnerType;

  partnerPanelState = false;
  preRegistrationPanelState = false;
  detailsRegistrationPanelState = false;

  taxList = [
    {account: null, value: null, name: 'keine'},
    {account: 1400, value: null, name: 'eigene'},
    {account: 1406, value: 0.19, name: '19%'},
    {account: 1401, value: 0.07, name: '7% '}
  ];

  isDetailsPanelDisabled = false;

  private subscription: Subscription = new Subscription();

  @Input()
  set informationUnits(infoUnits: InformationUnit[]) {
    if (infoUnits.length > 1) {
      this.isMultipleForm = true;
      this.createInitialForm();
      this.handleMultipleUserRights(infoUnits);
      this.updateFormOnMultipleSelection(infoUnits);
    } else {
      this.isMultipleForm = false;
      this.createInitialForm();
      this._infoUnit = infoUnits[0];
      this.handleUserRights(this._infoUnit.refObjectId);
      this.updateForm(infoUnits[0]);
      this.checkInfoUnitStatus(infoUnits[0].status);
      this.totalNetto = null;
      this.isBookingIds = !!infoUnits[0].accounting.bookingIds.length;
      this.isJournalEntries = false;
    }
  }

  @Input() set journalEntries(journalEntries: any) {
    if (journalEntries && this.isMultipleForm === false) {
      this.setAccountingData(journalEntries);
      this.isJournalEntries = true;
    } else {
      this.isJournalEntries = false;
    }
  }

  @Input() set partners(partners: Partner[]) {
    if (!partners.length) {
      this.partnerPanelState = true;
      this.isPartners = false;
    } else {
      this.isPartners = true;
    }
    this.handleEmptyPartnerSelect();
  }

  @Input() accounts: Account[];
  @Input() isLoading: boolean;

  @Output() onChangePartnerName = new EventEmitter<boolean>();
  @Output() onSelectRefObject = new EventEmitter<RefObject>();

  @ViewChild('preRegistrationProceedBtn', {static: false}) preRegistrationProceedBtn: MatButton;
  @ViewChild('detailsRegistrationProceedBtn', {static: false}) detailsRegistrationProceedBtn: MatButton;

  constructor(
    private fb: FormBuilder,
    private infoUnitService: InfoUnitService,
    private infoUnitPermissionsService: InfoUnitPermissionsService
  ) {
  }

  ngOnInit() {
  }

  onChangeCost1(cost) {
    this.cost1 = cost;
  }

  onChangeCost2(cost) {
    this.cost2 = cost;
  }

  createBlankForm200() {
    return this.fb.group({
      billNumber: [null],
      bookingDate: [null],
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      refObjectId: [null],
      currency: ['EUR', Validators.required],
      positions: this.fb.array([
        this.position
      ])
    });
  }

  createInitialForm() {
    this.formGroup100 = this.fb.group({
      id: [null],
      category: [null, Validators.required],
      refObjectId: [null, Validators.required],
      paid: [null],
      paymentAccountId: [null],
      subCategory: [null],
      status: [null],
      accounting: [null],
      description: [null]
    });

    this.formGroup150 = this.fb.group({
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

    this.formGroup200 = this.createBlankForm200();

    const categorySubscription = this.formGroup100.controls.category.valueChanges.subscribe(category => {
      if (this.formGroup100.dirty) {
        this.checkPartnerPanelAvailability(category);
      }
    });
    this.subscription.add(categorySubscription);
  }

  get position() {
    return this.fb.group({
      id: [null],
      konto: [null, Validators.required],
      kontoName: [null],
      netto: [null, [Validators.required, Validators.min(0.1)]],
      taxRate: this.fb.group({
        account: [null],
        name: [null]
      }),
      costCenter1: this.fb.group({
        id: [null],
        name: [null]
      }),
      costCenter2: this.fb.group({
        id: [null],
        name: [null]
      }),
      ust: [{value: null, disabled: true}],
      betrag: [null],
      bookingNote1: [null],
      bookingNote2: [null]
    });
  }

  private detectCommonRefObjects(iuArray: InformationUnit[] = []) {
    return iuArray.reduce((acc, item) => {
      return acc > -1 && acc === item.refObjectId ? acc :  null;
    }, iuArray[0].refObjectId);
  }

  private detectCommonCategory(iuArray: InformationUnit[] = []) {
    return iuArray.reduce((acc, item) => {
      return !!acc && acc === item.category ? acc :  null;
    }, iuArray[0].category);
  }

  private detectCommonPartnerId(iuArray: InformationUnit[] = []) {
    const infoUnitsCopy = iuArray.map(infoUnit => {
      const copy = {...infoUnit};
      copy.partnerId = copy.creditorId ? copy.creditorId : copy.debtorId;
      return copy;
    });

    return infoUnitsCopy.reduce((acc, item) => {
      return acc > -1 && acc === item.partnerId ? acc :  null;
    }, infoUnitsCopy[0].partnerId);
  }

  @Debounce(50)
  updateForm(iu) {
    const infoUnit = {...iu};
    infoUnit.partnerId = infoUnit.creditorId ? infoUnit.creditorId : infoUnit.debtorId;
    this.formGroup100.patchValue(infoUnit);
    this.formGroup150.patchValue(infoUnit);
    if (infoUnit.status <= 150 && this.infoUnitService.copyDetailsForm) {
      this.setCopyDetailsForm(this.infoUnitService.copyDetailsForm);
    } else {
      this.formGroup200.patchValue(infoUnit);
    }
    this.handleEmptyPartnerSelect();
    this.checkPartnerPanelAvailability(this.formGroup100.controls.category.value);
  }

  updateFormOnMultipleSelection(infoUnits) {
    const refObjectId = this.detectCommonRefObjects(infoUnits);
    const category = this.detectCommonCategory(infoUnits);
    let partnerObj;
    if (category) {
      const partnerId = category && this.detectCommonPartnerId(infoUnits);
      partnerObj = {
        partnerId,
        creditorId: infoUnits[0].creditorId,
        debtorId: infoUnits[0].debtorId
      };
    }

    // setTimeout to get rid of "expression has changed" error
    setTimeout(() => {
      this.formGroup100.patchValue({ category, refObjectId, ...partnerObj });
    }, 40);

    this.checkPartnerPanelAvailability(category);
  }

  checkInfoUnitStatus(status) {
    if (status < 100) {
      this.preRegistrationPanelState = true;
      this.partnerPanelState = !this.isPartners;
      this.detailsRegistrationPanelState = false;
    }
    if ((100 <= status) && (status < 150)) {
      // here we don't set 'partnerPanelState' to 'true',
      // because we can select partner from dropdown without collapsing panel
      this.preRegistrationPanelState = false;
      this.detailsRegistrationPanelState = false;
    }
    if ((150 <= status) && (status < 200)) {
      this.preRegistrationPanelState = false;
      this.partnerPanelState = !this.isPartners;
      this.detailsRegistrationPanelState = true;
    }
    if (status >= 200) {
      this.detailsRegistrationPanelState = false;
    }
    this.checkDetailsPanelAvailability(status);
  }

  addNewPartner() {
    this.formGroup150.reset();
    this.partnerPanelState = true;
  }

  getFormValues() {
    return {...this.formGroup100.value};
  }

  getCurrentFormStatus() {
    if (this.formGroup100.touched && this.formGroup150.touched && this.formGroup200.touched) {
      return 200;
    }
    if (this.formGroup100.touched && this.formGroup150.touched) {
      return 150;
    }
    return 100;
  }

  getJournalEntries() {
    if (this.isMultipleForm && this.formGroup200.dirty) {
      this.validateAllFormFields(this.formGroup150);
      if (this.formGroup150.valid) {
        return this.getJournalEntriesFormData();
      }
      // creating blank journalEntry to store nothing if a partner not selected
      return this.getJournalEntriesFormData(this.createBlankForm200());
    } else {
      return this.getJournalEntriesFormData();
    }
  }

  getJournalEntriesFormData(sourceForm = this.formGroup200) {
    const partnerId = this.formGroup150.get('partnerId').value;
    return {
      value: this.getAccountingData(sourceForm.value, partnerId),
      isFormChanged: sourceForm.dirty,
    };
  }

  getPartner() {
    return {
      value: this.formGroup150.controls.partner.value,
      isFormChanged: this.formGroup150.dirty,
      isDebtor: this.checkCategory(this.formGroup100.controls.category.value)
    };
  }

  @Debounce(50)
  setCopyDetailsForm(form) {
    this.formGroup200.patchValue(form);
    if (!form.positions) {
      return;
    }
    const linesFormArray = this.formGroup200.get('positions') as FormArray;
    linesFormArray.controls = [];
    form.positions.forEach((item, i) => {
      linesFormArray.push(this.position);
      linesFormArray.at(i).patchValue({
        konto: item.konto,
        netto: item.netto,
        betrag: item.betrag,
        costCenter1: item.costCenter1,
        costCenter2: item.costCenter2,
        taxRate: item.taxRate,
        ust: item.ust,
        bookingNote1: item.bookingNote1,
        bookingNote2: item.bookingNote2
      });
    });
  }

  setAccountingData(journalEntries) {
    const linesFormArray = this.formGroup200.get('positions') as FormArray;
    if (!(journalEntries && journalEntries.length)) {
      linesFormArray.controls = [];
      linesFormArray.push(this.position);
      return;
    }
    const serviceDateStart = journalEntries[0].creditPositions[0].serviceDateStart;
    const serviceDateEnd = journalEntries[0].creditPositions[0].serviceDateEnd;
    const bookingDate = journalEntries[0].bookingDate;
    const refObjectId = journalEntries[0].refObjectId;
    this.formGroup200.patchValue({serviceDateStart, serviceDateEnd, bookingDate, refObjectId});
    linesFormArray.controls = [];
    journalEntries.forEach((item, i) => {
      linesFormArray.push(this.position);
      linesFormArray.at(i).patchValue({
        id: item.id,
        konto: item.debitPositions[0].account.accountNumber,
        netto: item.debitPositions[0].amount,
        betrag: item.creditPositions[0].amount,
        costCenter1: {
          id: item.debitPositions[0].costCenter1,
        },
        costCenter2: {
          id: item.debitPositions[0].costCenter2,
        },
        taxRate: {
          account: item.debitPositions[1] ? item.debitPositions[1].account.accountNumber : null,
          name: item.debitPositions[1] ? this.taxList.find(tax => tax.account === item.debitPositions[1].account.accountNumber).name : null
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

  getAccountingData(form, partnerAccount = null) {
    const {bookingDate, serviceDateStart, serviceDateEnd, currency, refObjectId, positions} = form;
    const journalEntries = [];
    positions.forEach(item => {
      const creditPositions = [{
        amount: item.betrag,
        account: partnerAccount,
        costCenter1: item.costCenter1.id,
        costCenter2: item.costCenter2.id,
        bookingDate: this.formatDate(bookingDate),
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
        bookingNote1: item.bookingNote1,
        bookingNote2: item.bookingNote2
      }];

      let debitPositions;
      const debitPositionLeft = {
        amount: item.netto ? +item.netto.toFixed(2) : null,
        account: item.konto,
        costCenter1: item.costCenter1.id,
        costCenter2: item.costCenter2.id,
        bookingDate: this.formatDate(bookingDate),
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
        bookingNote1: item.bookingNote1,
        bookingNote2: item.bookingNote2
      };
      if (item.taxRate && item.taxRate.account) {
        const debitPositionRight = {
          amount: item.ust && +item.ust.toFixed(2),
          account: item.taxRate.account,
          costCenter1: item.costCenter1.id,
          costCenter2: item.costCenter2.id,
          bookingDate: this.formatDate(bookingDate),
          serviceDateStart: this.formatDate(serviceDateStart),
          serviceDateEnd: this.formatDate(serviceDateEnd)
        };
        debitPositions = [debitPositionLeft, debitPositionRight];
      } else {
        debitPositions = [debitPositionLeft];
      }

      journalEntries.push({
        bookingDate,
        debitPositions,
        creditPositions,
        currency,
        refObjectId,
        id: item.id
      });
    });

    return journalEntries;
  }

  formatDate(data) {
    if (data) {
      return typeof data === 'string' ? data : data.format('YYYY-MM-DD');
    }
  }

  onDeleteJournalEntry(entryId) {
    this.infoUnitService.deleteJournalEntry(entryId, this._infoUnit.id);
  }

  setPartner(partner) {
    if (partner) {
      this.formGroup150.controls.partner.patchValue({
        ...partner,
        address: partner.address || {}
      });
    }
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormArray) {
        for (const control1 of control.controls) {
          if (control1 instanceof FormControl) {
            control1.markAsTouched({onlySelf: true});
          }
          if (control1 instanceof FormGroup) {
            this.validateAllFormFields(control1);
          }
        }
      }
      if (control instanceof FormControl) {
        control.markAsTouched({onlySelf: true});
      } else if (control instanceof FormGroup) {
        this.validateAllFormFields(control);
      }
    });
  }

  proceed(status) {
    if (status === 100) {
      if (this.formGroup100.valid) {
        if (this.formGroup200.dirty) {
          this.infoUnitService.setCopyDetailsForm(this.formGroup200.value);
        }
        this.infoUnitService.saveInfoUnit(
          this.getFormValues(),
          this.getJournalEntries(),
          this.getPartner(),
          this.isPartnerNameExist,
          status
        ).subscribe();
      } else {
        this.preRegistrationPanelState = true;
        this.validateAllFormFields(this.formGroup100);
      }
    } else if (status === 150) {
      if (this.formGroup100.valid && this.formGroup150.controls.partner.get('name').valid) {
        if (this.formGroup200.dirty) {
          this.infoUnitService.setCopyDetailsForm(this.formGroup200.value);
        }
        this.infoUnitService.saveInfoUnit(
          this.getFormValues(),
          this.getJournalEntries(),
          this.getPartner(),
          this.isPartnerNameExist,
          status
        ).subscribe();
      } else {
        if (this.formGroup100.invalid) {
          this.preRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup100);
        }
        if (this.formGroup150.invalid) {
          this.validateAllFormFields(this.formGroup150);
          this.checkPartnerSelectStatus();
        }
      }
    } else if (status === 200) {
      if (this.formGroup100.valid && this.formGroup150.controls.partner.get('name').valid && this.formGroup200.valid) {
        this.infoUnitService.saveInfoUnit(
          this.getFormValues(),
          this.getJournalEntries(),
          this.getPartner(),
          this.isPartnerNameExist,
          status
        ).subscribe();
      } else {
        if (this.formGroup100.invalid) {
          this.preRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup100);
        }
        if (this.formGroup150.invalid) {
          this.validateAllFormFields(this.formGroup150);
          this.checkPartnerSelectStatus();
        }
        if (this.formGroup200.invalid) {
          this.detailsRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup200);
        }
      }
    } else {
      this.infoUnitService.saveInfoUnit(
        this.getFormValues(),
        this.getJournalEntries(),
        this.getPartner(),
        this.isPartnerNameExist,
        status
      ).subscribe();
    }
  }

  checkPartnerSelectStatus() {
    if (this.formGroup150.controls.partnerId.disabled) {
      this.partnerPanelState = true;
    }
  }

  handleEmptyPartnerSelect() {
    if (this.isPartners) {
      if (this.formGroup150.controls.partnerId.disabled) {
        this.formGroup150.controls.partnerId.enable();
      }
    } else {
      this.formGroup150.controls.partnerId.setValidators(null);
      this.formGroup150.controls.partnerId.disable();
    }
  }

  setPartnerPanelState(state) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.formGroup150[state]();
    }, 100);
  }

  setDetailsPanelState(state) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.isDetailsPanelDisabled = state === 'disable';
      this.formGroup200[state]();
    }, 100);
  }

  checkPartnerPanelAvailability(isValue) {
    !isValue ? this.setPartnerPanelState('disable') : this.setPartnerPanelState('enable');
  }

  checkDetailsPanelAvailability(status) {
    status < 150 ? this.setDetailsPanelState('disable') : this.setDetailsPanelState('enable');
  }

  changePartnerName(isExist) {
    this.onChangePartnerName.emit(isExist);
    this.isPartnerNameExist = isExist;
  }

  selectRefObject(refObject) {
    this.refObjectName = refObject.name || refObject.firstName + ' ' + (refObject.lastName ? refObject.lastName : '');
    this.onSelectRefObject.emit(refObject.id);
    this.handleUserRights(refObject.id);
  }

  getCategoryLabel(category) {
    return CATEGORIES_LABELS[category] || '';
  }

  selectPaymentMethod(method) {
    this.paymentMethod = method;
  }

  getTotalNetto(netto) {
    if (netto === 0) {
      return;
    }
    this.totalNetto = netto;
  }

  onFocusOutPreRegistration() {
    this.preRegistrationProceedBtn.focus();
  }

  onFocusOutDetailsRegistration() {
    this.detailsRegistrationProceedBtn.focus();
  }

  checkValidation(form) {
    if (this.isBookingIds) {
      if (form.controls.partnerId) {
        return !(this.isJournalEntries && (this.formGroup150.controls.partnerId.value ||
          this.formGroup150.controls.partner.get('name').valid));
      }
      return !(this.isJournalEntries && form.valid);
    } else {
      if (form.controls.partnerId) {
        return !(this.formGroup150.controls.partnerId.value || this.formGroup150.controls.partner.get('name').valid);
      }
      return form.invalid;
    }
  }

  checkCategory(category) {
    return category && category === 'OUTGOING_INVOICE';
  }

  checkCreditor(category, debtor) {
    return (!category && !debtor) || !this.checkCategory(category);
  }

  handleUserRights(refObjectId) {
    this.infoUnitPermissionsService.setUserPermissions(refObjectId);
  }

  handleMultipleUserRights(infoUnits) {
    this.infoUnitPermissionsService.setLowestUserPermissions(infoUnits);
  }

  checkPreAscertainmentRights() {
    return this.isMultipleForm ?
      this.infoUnitPermissionsService.checkMultiplePreAscertainmentRights() : this.infoUnitPermissionsService.checkPreAscertainmentRights();
  }

  checkAscertainmentRights() {
    return this.isMultipleForm ?
      this.infoUnitPermissionsService.checkMultipleAscertainmentRights() : this.infoUnitPermissionsService.checkAscertainmentRights();
  }

  checkValidateRights() {
    return this.isMultipleForm ?
      this.infoUnitPermissionsService.checkMultipleValidateRights() : this.infoUnitPermissionsService.checkValidateRights();
  }

  checkPayRights() {
    return this.isMultipleForm ?
      this.infoUnitPermissionsService.checkMultiplePayRights() : this.infoUnitPermissionsService.checkPayRights();
  }

  checkApprovePaymentsRights() {
    return this.isMultipleForm ?
      this.infoUnitPermissionsService.checkMultipleApprovePaymentsRights() : this.infoUnitPermissionsService.checkApprovePaymentsRights();
  }

  checkRefObjectState() {
    return this._infoUnit.refObjectId ? this.checkPreAscertainmentRights() : true;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
