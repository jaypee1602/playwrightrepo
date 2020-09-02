import {Component, OnInit, Input, Output, EventEmitter, OnDestroy, ViewChild} from '@angular/core';
import Debounce from 'debounce-decorator';
import { debounce } from 'debounce-decorator'
import {Subscription} from 'rxjs';
import {MatButton} from '@angular/material';
import {FormGroup, FormControl, FormArray} from '@angular/forms';
import {getCostCenters1byRefObjectId, getCostCenters2byRefObjectId} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {InfoUnitService, InfoUnitPermissionsService, FormService, UtilsService} from '@app/core/services';
import {
  Account,
  InformationUnit,
  PaymentAccount,
  Partner,
  PartnerType,
  CashBook,
  CostCenter,
  User,
  JournalEntryAccounting,
  PaymentAccountType,
  PaymentSchedule,
} from '@app/core/models';
import hash from 'hash-it';
import {CATEGORIES_LABELS} from '@app/constants';

@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss']
})
export class InfoUnitFormComponent implements OnInit, OnDestroy {

  _infoUnit: InformationUnit;
  _users: User[] = [];
  processingUsers: User[] = [];
  isMultipleForm = false;

  formGroup: FormGroup;
  formGroupDetailsDates: FormGroup;
  formGroup100: FormGroup;
  formGroup150: FormGroup;
  formGroup200: FormGroup;

  accountingData: JournalEntryAccounting;
  costCenters1: CostCenter[];
  costCenters2: CostCenter[];
  cost1 = null;
  cost2 = null;
  isPartnerNameExist = false;
  refObjectName = '';
  paymentMethod: PaymentAccount | CashBook;
  totalNetto: number | null;
  isBookingIds = false;
  isPaid = false;
  isInScheduledPaymentMode = false;
  isJournalEntries = false;
  partnerType = PartnerType;

  partnerPanelState = false;
  preRegistrationPanelState = false;
  detailsRegistrationPanelState = false;

  isDetailsPanelDisabled = false;

  selectedRefObjectId: number;
  selectedCategoryName: string;
  hasAscertainmentRights = false;
  hasValidateRights = false;
  hasApprovePaymentsRights = false;
  hasPayRights = false;

  formChanged = false;
  form100IsChanged = false;
  form150IsChanged = false;
  form200IsChanged = false;
  formDetailsDatesIsChanged = false;

  private subscription: Subscription = new Subscription();
  private previousFormsValueByForm: number[] = [null, null, null];

  @Input()
  set informationUnits(infoUnits: InformationUnit[]) {
    this.createInitialForm();
    this.clearCostsValues();
    if (infoUnits.length > 1) {
      this.isMultipleForm = true;
      this.updateFormOnMultipleSelection(infoUnits);
    } else {
      this.isMultipleForm = false;
      this._infoUnit = infoUnits[0];
      this.handleUserRights(this._infoUnit.refObjectId, this._infoUnit.category);
      this.updateForm(infoUnits[0]);
      this.checkInfoUnitStatus(infoUnits[0].status);
      this.getCostCenters(this._infoUnit.refObjectId);
      this.totalNetto = null;
      this.isBookingIds = !!infoUnits[0].accounting.bookingIds.length;
      this.isPaid = this._infoUnit.paid && !!(this._infoUnit.bankAccountId || this._infoUnit.cashBookId);
      this.isJournalEntries = false;
      this.handleProcessingUsers(this._users, this._infoUnit);
      this.storeLastFormData();
      setTimeout(() => this.storeLastFormData(), 800);
    }
  }

  @Input() set journalEntries(journalEntries: any) {
    if (journalEntries && this.isMultipleForm === false) {
      this.formService.setAccountingData(journalEntries, this.formGroup200);
      this.isJournalEntries = true;
    } else {
      this.isJournalEntries = false;
    }
    this.storeLastFormData();
  }

  @Input() set partners(partners: Partner[]) {
    this.storeLastFormData();
  }

  @Input() set users(users: User[]) {
    this._users = users;
    this.handleProcessingUsers(this._users, this._infoUnit);
  }

  @Input() accounts: Account[];
  @Input() taxAccounts: Account[];
  @Input() isLoading: boolean;

  @Output() isChanged = new EventEmitter<boolean>();
  @Output() onChangePartnerName = new EventEmitter<boolean>();
  @Output() onSelectRefObject = new EventEmitter<number>();

  @ViewChild('preRegistrationProceedBtn', {static: false}) preRegistrationProceedBtn: MatButton;
  @ViewChild('detailsRegistrationProceedBtn', {static: false}) detailsRegistrationProceedBtn: MatButton;

  private handleFormsChanges = debounce(() => {
    this.formChanged = this.isMultipleForm ? false : this.wasSomeFormsDataChanged();
    this.form100IsChanged = this.wasFormDataChanged(0);
    this.form150IsChanged = this.wasFormDataChanged(1);
    this.form200IsChanged = this.wasFormDataChanged(2);
    this.formDetailsDatesIsChanged = this.wasFormDataChanged(3);
    this.isChanged.emit(this.formChanged);
  }, 10);

  constructor(
    private store: Store<State>,
    private formService: FormService,
    private utils: UtilsService,
    private infoUnitService: InfoUnitService,
    private infoUnitPermissionsService: InfoUnitPermissionsService
  ) {
  }

  ngOnInit() {
  }

  createInitialForm() {
    this.formGroup100 = this.formService.getBlankForm100();
    this.formGroup150 = this.formService.getBlankForm150();
    if (!this.isJournalEntries) {
      this.formGroup200 = this.formService.getBlankDetailsForm();
    }
    this.formGroupDetailsDates = this.formService.getBlankDetailsAccounting();

    this.formChanged = false;
    this.form100IsChanged = false;
    this.form150IsChanged = false;
    this.form200IsChanged = false;

    const accountingSubscription = this.formAccounting.valueChanges
      .subscribe((value: JournalEntryAccounting) => {
        if (value) {
          this.accountingData = {...value};
          if (value.preliminaryVatReturnDate) {
            this.accountingData.preliminaryVatReturnDate = {...value.preliminaryVatReturnDate};
          }
        }
      });

    const formGroup100Subscription = this.formGroup100.valueChanges
      .subscribe(this.handleFormsChanges);
    const formGroup150Subscription = this.formGroup150.valueChanges
      .subscribe(this.handleFormsChanges);
    const formGroup200Subscription = this.formGroup200.valueChanges
      .subscribe(this.handleFormsChanges);

    this.subscription
      .add(accountingSubscription)
      .add(formGroup100Subscription)
      .add(formGroup150Subscription)
      .add(formGroup200Subscription);
  }

  get position() {
    return this.formService.getPaymentPosition();
  }

  get formAccounting() {
    return this.formGroupDetailsDates.get('accounting') as FormGroup;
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

  private detectCommonPartnerId(iuArray: InformationUnit[] = []): number {
    const infoUnitsCopy = iuArray.map(infoUnit => {
      return {...infoUnit};
    });

    return infoUnitsCopy.reduce((acc, item) => {
      return acc > -1 && acc === item.partnerId ? acc :  null;
    }, infoUnitsCopy[0].partnerId);
  }

  @Debounce(20)
  private storeLastFormData() {
    this.previousFormsValueByForm = this.getFormsDataAsAStringArray();
    this.handleFormsChanges();
  }

  private getFormsDataAsAString() {
    return this.getFormsDataAsAStringArray().join('');
  }

  private getFormsDataAsAStringArray() {
    return [
      this.formGroup100,
      this.formGroup150,
      this.formGroup200,
      this.formGroupDetailsDates
    ].map(form => hash(this.utils.removeEmptyFieldsFromObject(form.value)));
  }

  private wasSomeFormsDataChanged() {
    return this.previousFormsValueByForm.every(val => val === null)
      ? false
      : this.previousFormsValueByForm.join('') !== this.getFormsDataAsAString();
  }

  private wasFormDataChanged(form: 0 | 1 | 2 | 3) {
    const previous = this.previousFormsValueByForm[form];
    return previous === null
      ? false
      : this.getFormsDataAsAStringArray()[form] !== previous;
  }

  // @Debounce(50)
  updateForm(iu) {
    const infoUnit = {...iu};
    infoUnit.paymentAccountId = infoUnit.bankAccountId ?
      {type: PaymentAccountType.BANK_ACCOUNT, id: infoUnit.bankAccountId} :
      {type: PaymentAccountType.CASH_BOOK, id: infoUnit.cashBookId};
    this.formGroup100.patchValue(infoUnit);
    this.formGroup150.patchValue(infoUnit);
    if (infoUnit.status <= 150 && this.infoUnitService.copyDetailsForm) {
      this.setCopyDetailsForm(this.infoUnitService.copyDetailsForm);
    } else {
      infoUnit.accounting.preliminaryVatReturnDate =
        this.formService.setPreliminaryVatReturnDate(infoUnit.accounting.preliminaryVatReturnDate);
      this.formGroup200.patchValue(infoUnit);
      this.formGroupDetailsDates.patchValue(infoUnit);
    }
    this.selectedCategoryName = infoUnit.category;
    this.selectedRefObjectId = infoUnit.refObjectId;
    this.checkPartnerPanelState(this.selectedCategoryName);
  }

  updateFormOnMultipleSelection(infoUnits) {
    const refObjectId = this.detectCommonRefObjects(infoUnits);
    const category = this.detectCommonCategory(infoUnits);
    let partnerId: number;
    if (category) {
      partnerId = this.detectCommonPartnerId(infoUnits);
    }

    // setTimeout to get rid of "expression has changed" error
    setTimeout(() => {
      this.formGroup100.patchValue({category, refObjectId});
      if (partnerId) {
        this.formGroup150.patchValue({partnerId});
      }
    }, 40);

    this.checkPartnerPanelState(category);
  }

  checkInfoUnitStatus(status) {
    if (status < 100) {
      this.preRegistrationPanelState = true;
      this.partnerPanelState = false;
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
      this.detailsRegistrationPanelState = true;
    }
    if (status >= 200 && !this.isJournalEntries) {
      this.detailsRegistrationPanelState = false;
      this.partnerPanelState = false;
    }
    this.checkDetailsPanelStateByStatus(status);
  }

  addNewPartner() {
    const formBankConnections = this.formGroup150.controls.partner.get('bankConnections') as FormArray;
    this.formService.clearFormArray(formBankConnections);
    this.formGroup150.reset();
    this.partnerPanelState = true;
  }

  getFormValues() {
    if (this._infoUnit.status >= 150) {
      const {invoiceNumber} = this.formGroupDetailsDates.value;
      const {
        currency,
        documentDate,
        dueDate,
        preliminaryVatReturnDate,
        serviceDateStart,
        serviceDateEnd
      } = this.formAccounting.value;
      const accounting = {
        currency,
        preliminaryVatReturnDate: this.formService.getPreliminaryVatReturnDate(preliminaryVatReturnDate),
        documentDate: this.formatDate(documentDate),
        dueDate: this.formatDate(dueDate),
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd)
      };
      return {...this.formGroup100.value, accounting, invoiceNumber};
    }
    return {...this.formGroup100.value, accounting: {}};
  }

  getCurrentFormStatus() {
    if (this._infoUnit.status > 200) {
      return this._infoUnit.status;
    }
    if (
      ((this.formGroup100.touched && this.formGroup150.touched)
      || (this._infoUnit.status >= 150 && this._infoUnit.status <= 200)
      ) && (this.formGroup200.valid || this._infoUnit.scheduledPayments && this._infoUnit.scheduledPayments.length)) {
      return 200;
    }
    if (this.formGroup100.touched && this.formGroup150.touched) {
      return 150;
    }
    return 100;
  }

  getJournalEntries() {
    if (this.formGroup200.valid) {
      // TODO: refactor formGroup200 and formGroupDetailsDates forms because of fields duplication
      this.formGroup200.patchValue(this.formGroupDetailsDates.value);
      return this.getJournalEntriesFormData();
    }
    // creating blank journalEntry to store nothing if a partner not selected
    return this.getJournalEntriesFormData(this.formService.getBlankDetailsForm());
  }

  getJournalEntriesFormData(sourceForm = this.formGroup200) {
    const partner = this.formGroup150.get('partner').value;
    return {
      value: this.formService.getAccountingData(sourceForm.value, partner, 'UPV'),
      isFormChanged: this.form200IsChanged,
    };
  }

  getPartner() {
    const partnerForm = this.formGroup150.controls.partner as FormGroup;
    return {
      value: this.formService.getPartnerBankConnections(partnerForm),
      isFormChanged: this.form150IsChanged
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
        costCenter1Id: item.costCenter1Id,
        costCenter2Id: item.costCenter2Id,
        taxRate: item.taxRate,
        ust: item.ust,
        bookingNote1: item.bookingNote1,
        bookingNote2: item.bookingNote2
      });
    });
    this.storeLastFormData();
  }

  formatDate(date) {
    return this.utils.ensureDateIsInString(date);
  }

  onDeleteJournalEntry(entryId) {
    this.infoUnitService.deleteJournalEntry(entryId, this._infoUnit.id);
  }

  setPartner(partner) {
    if (partner) {
      const partnerForm = this.formGroup150.controls.partner as FormGroup;
      partnerForm.patchValue({
        ...partner,
        address: partner.address || {}
      });
      this.formService.setPartnerBankConnections(partner, partnerForm);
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

  highlightRequiredFields() {
    // reset fields needs for highlighting fields (make markAsTouched works)
    if (!this.formGroup100.controls.category.value) {
      this.formGroup100.controls.category.reset();
    }
    if (!this.formGroup100.controls.refObjectId.value) {
       this.formGroup100.controls.refObjectId.reset();
    }
    this.validateAllFormFields(this.formGroup100);
  }

  proceed(status) {
    if (status === 100) {
      if (this.formGroup100.valid) {
        if (this.formGroup200.dirty) {
          this.infoUnitService.setCopyDetailsForm(this.formGroup200.value);
        }
        this.saveInfoUnit(status);
      } else {
        this.preRegistrationPanelState = true;
        this.validateAllFormFields(this.formGroup100);
      }
    } else if (status === 150) {
      if (this.formGroup100.valid && this.formGroup150.controls.partner.get('name').valid) {
        if (this.formGroup200.dirty) {
          this.infoUnitService.setCopyDetailsForm(this.formGroup200.value);
        }
        this.saveInfoUnit(status);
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
        this.saveInfoUnit(status);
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
      this.saveInfoUnit(status);
    }
  }

  handlePaymentScheduleUpdate(scheduledPayments: PaymentSchedule[]) {
    const { id } = this._infoUnit;
    const accounting = this.formAccounting.value;
    const { year, month } = accounting.preliminaryVatReturnDate;
    const status = (scheduledPayments.length || this.isJournalEntries) ? 200 : 150;

    accounting.preliminaryVatReturnDate = `${year}-${month}`;

    this.infoUnitService.save({
      id,
      scheduledPayments,
      accounting,
      status
    });
  }

  private saveInfoUnit(status: number) {
    this.infoUnitService.saveInfoUnit(
      this.getFormValues(),
      this.getJournalEntries(),
      this.getPartner(),
      this.isPartnerNameExist,
      status
    ).subscribe(() => this.storeLastFormData());
  }

  checkPartnerSelectStatus() {
    if (this.formGroup150.controls.partnerId.disabled) {
      this.partnerPanelState = true;
    }
  }

  setPartnerPanelState(state: 'disable' | 'enable') {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.formGroup150[state]();
      this.storeLastFormData();
    }, 100);
  }

  setDetailsPanelState(state: 'disable' | 'enable') {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.isDetailsPanelDisabled = state === 'disable';
      this.formAccounting[state]();
      this.formGroup200[state]();
      this.storeLastFormData();
    }, 100);
  }

  checkPartnerPanelState(isValue) {
    !isValue ? this.setPartnerPanelState('disable') : this.setPartnerPanelState('enable');
  }

  checkDetailsPanelStateByStatus(status: number) {
    status < 150 ? this.setDetailsPanelState('disable') : this.setDetailsPanelState('enable');
  }

  checkDetailsPanelState(selectedRefObjectId: number) {
    if (this._infoUnit.status >= 150) {
      this._infoUnit && this._infoUnit.refObjectId !== selectedRefObjectId ?
        this.setDetailsPanelState('disable') : this.setDetailsPanelState('enable');
    }
  }

  changePartnerName(isExist) {
    this.onChangePartnerName.emit(isExist);
    this.isPartnerNameExist = isExist;
  }

  selectRefObject(refObject) {
    this.refObjectName = refObject.name || refObject.firstName + ' ' + (refObject.lastName ? refObject.lastName : '');
    if (this.selectedRefObjectId && refObject && this.selectedRefObjectId !== refObject.id) {
      this.clearCostCenters();
    }
    this.selectedRefObjectId = refObject.id;
    this.onSelectRefObject.emit(this.selectedRefObjectId);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
    this.getCostCenters(this.selectedRefObjectId);
    this.checkDetailsPanelState(this.selectedRefObjectId);
  }

  onChangeCategory(category) {
    this.checkPartnerPanelState(category);
    this.selectedCategoryName = category ? category.name : null;

    if (this._infoUnit && category !== this._infoUnit.category) {
      this.formGroup150.reset();
    }
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  @Debounce(5)
  getCostCenters(refObjectId) {
    if (refObjectId) {
      this.infoUnitService.getAllCostCenters(refObjectId);
      const costCenters1Subscription = this.store.select(getCostCenters1byRefObjectId, refObjectId)
        .subscribe(costCenters1 => {
          this.costCenters1 = costCenters1;
          this.storeLastFormData();
        });
      const costCenters2Subscription = this.store.select(getCostCenters2byRefObjectId, refObjectId)
        .subscribe(costCenters2 => {
          this.costCenters2 = costCenters2;
          this.storeLastFormData();
        });
      this.subscription.add(costCenters1Subscription).add(costCenters2Subscription);
    } else {
      this.costCenters1 = [];
      this.costCenters2 = [];
    }
  }

  getCategoryLabel(category: string) {
    return CATEGORIES_LABELS[category] || '';
  }

  selectPaymentMethod(method) {
    this.paymentMethod = method;
    this.setPaymentMethod(this.paymentMethod);
  }

  setPaymentMethod(method) {
    const bankAccountIdControl = this.formGroup100.controls.bankAccountId;
    const cashBookIdControl = this.formGroup100.controls.cashBookId;
    if (method) {
      // TODO: change checking for 'accountNumber' when we would have 'paymentType' from API
      if (method.accountNumber) {
        bankAccountIdControl.patchValue(method.id);
        cashBookIdControl.patchValue(null);
      } else {
        bankAccountIdControl.patchValue(null);
        cashBookIdControl.patchValue(method.id);
      }
    } else {
      bankAccountIdControl.patchValue(null);
      cashBookIdControl.patchValue(null);
    }
  }

  onChangeCost1(cost) {
    this.cost1 = cost;
  }

  onChangeCost2(cost) {
    this.cost2 = cost;
  }

  clearCostCenters() {
    const costCenter1Id = this.formGroup100.controls.costCenter1Id;
    const costCenter2Id = this.formGroup100.controls.costCenter2Id;
    costCenter1Id.patchValue(null);
    costCenter2Id.patchValue(null);
    this.clearCostsValues();
  }

  clearCostsValues() {
    this.cost1 = null;
    this.cost2 = null;
  }

  getTotalNetto(netto) {
    if (netto === 0) {
      return;
    }
    this.totalNetto = netto;
  }

  onFocusOutPreRegistration() {
    if (this.preRegistrationProceedBtn) {
      this.preRegistrationProceedBtn.focus();
    }
  }

  onFocusOutDetailsRegistration() {
    if (this.detailsRegistrationProceedBtn) {
      this.detailsRegistrationProceedBtn.focus();
    }
  }

  // TODO: make sure that all the checks that performed still needed and possibly split to separate method for form200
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

  isCategoryOutgoing(category) {
    return this.infoUnitService.isCategoryOutgoing(category);
  }

  handleUserRights(refObjectId, category) {
    this.infoUnitPermissionsService.setUserPermissions(refObjectId, category);
    this.hasAscertainmentRights = this.infoUnitPermissionsService.checkAscertainmentRights();
    this.hasValidateRights = this.infoUnitPermissionsService.checkValidateRights();
    this.hasApprovePaymentsRights = this.infoUnitPermissionsService.checkApprovePaymentsRights();
    this.hasPayRights = this.infoUnitPermissionsService.checkPayRights();
  }

  getCostCenterName(costListName, costId) {
    const cost = this[costListName].find(item => item.id === costId);
    return cost && cost.name;
  }

  handleProcessingUsers(users, infoUnit) {
    if (users && users.length && infoUnit && infoUnit.processingUserIds) {
      this.processingUsers = users.filter(item => infoUnit.processingUserIds.includes(item.id));
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
