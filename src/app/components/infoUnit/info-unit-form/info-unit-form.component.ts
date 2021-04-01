import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ChangeDetectorRef } from '@angular/core';
import Debounce, { debounce } from 'debounce-decorator';
import { tap } from 'rxjs/operators';
import { MatButton } from '@angular/material/button';
import { FormGroup, FormControl, FormArray, Validators } from '@angular/forms';
import {
  InfoUnitService,
  InfoUnitPermissionsService,
  FormService,
  UtilsService,
  UserService,
} from '@app/core/services';
import {
  Account,
  InformationUnit,
  PaymentAccount,
  PartnerType,
  CashBook,
  CostCenter,
  User,
  JournalEntryAccounting,
  PaymentSchedule,
  PaymentAccountObj,
  StatusChanges,
  JournalEntrySourceType,
  InfoUnitStatus,
} from '@app/core/models';
import hash from 'hash-it';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subscription } from 'rxjs';
import { JournalEntry } from '../../../core/models/journalEntry.model';

@UntilDestroy()
@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss'],
})
export class InfoUnitFormComponent implements OnInit {
  formGroup: FormGroup;

  formGroupDetailsDates: FormGroup;

  formGroup100: FormGroup;

  formGroup150: FormGroup;

  formGroup200: FormGroup;

  formChanged = false;

  form100IsChanged = false;

  form150IsChanged = false;

  form200IsChanged = false;

  formDetailsDatesIsChanged = false;

  private previousFormsValueByForm: number[] = [null, null, null];

  private form200Subscription: Subscription;

  _infoUnit: InformationUnit;

  users: User[] = [];

  processingUsers: User[] = [];

  accountingData: JournalEntryAccounting;

  cost1: CostCenter = null;

  cost2: CostCenter = null;

  isPartnerNameExist = false;

  paymentMethod: PaymentAccount | CashBook;

  totalAmount: number | null;

  partnerType = PartnerType;

  paymentAccountObj: PaymentAccountObj;

  isImportantDocument = false;

  isMultipleForm = false;

  isPaid = false;

  isFilledFromOCR = false;

  isBookingIds = false;

  isInScheduledPaymentMode = false;

  isJournalEntries = false;

  isDetailsPanelDisabled = false;

  partnerPanelState = false;

  preRegistrationPanelState = false;

  detailsRegistrationPanelState = false;

  hasAscertainmentRights = false;

  hasValidateRights = false;

  hasApprovePaymentsRights = false;

  hasPayRights = false;

  selectedRefObjectId: number;

  selectedCategoryName: string;

  statusChange300: StatusChanges = null;

  statusChange400: StatusChanges = null;

  status = InfoUnitStatus;

  @Input()
  set informationUnits(infoUnits: InformationUnit[]) {
    this.clearCostsValues();
    if (infoUnits.length > 1) {
      this.isMultipleForm = true;
      this.updateFormOnMultipleSelection(infoUnits);
      this.createInitialForm();
    } else {
      this.isMultipleForm = false;
      [this._infoUnit] = infoUnits;
      this.createInitialForm();
      this.handleUserRights(this._infoUnit.refObjectId, this._infoUnit.category);
      this.updateForm(this._infoUnit);
      this.checkInfoUnitStatus(this._infoUnit.status);
      this.totalAmount = null;
      this.isBookingIds = !!this._infoUnit.accounting.bookingIds.length;
      this.isPaid = this._infoUnit.paid;
      this.isJournalEntries = false;
      this.handleProcessingUsers(this.users, this._infoUnit);
      this.statusChanges(this._infoUnit);
      this.storeLastFormData();
    }
  }

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    this.isJournalEntries = journalEntries && !!journalEntries.length;
    if (this.isJournalEntries && this.isMultipleForm === false) {
      this.isFilledFromOCR = false;
      this.formService.setAccountingData(journalEntries, this.formGroup200);
    } else {
      // cleared form if we moved from selected infoUnit with journal entries
      this.createForm200();
      setTimeout(() => this.storeLastFormData(), 10);
    }
  }

  @Input() accounts: Account[];

  @Input() taxAccounts: Account[];

  @Input() isLoading: boolean;

  @Input() isUpdating: boolean;

  @Input() refObjectTypeWasChanged: boolean;

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Output() isChanged = new EventEmitter<boolean>();

  @Output() onSelectRefObject = new EventEmitter<number>();

  @ViewChild('preRegistrationProceedBtn') preRegistrationProceedBtn: MatButton;

  @ViewChild('detailsRegistrationProceedBtn')
  detailsRegistrationProceedBtn: MatButton;

  private handleFormsChanges = debounce(() => {
    this.formChanged = this.isMultipleForm ? false : this.wasSomeFormsDataChanged();
    this.form100IsChanged = this.wasFormDataChanged(0);
    this.form150IsChanged =
      this.wasFormDataChanged(1) && (this.formGroup150.touched || this.formGroup150.dirty);
    this.form200IsChanged = this.wasFormDataChanged(2) && !this.formGroup200.pristine;
    this.formDetailsDatesIsChanged = this.wasFormDataChanged(3);
    this.isChanged.emit(this.formChanged);
  }, 10);

  constructor(
    private formService: FormService,
    private utils: UtilsService,
    private infoUnitService: InfoUnitService,
    private infoUnitPermissionsService: InfoUnitPermissionsService,
    private confirmDialogService: ConfirmDialogService,
    private userService: UserService,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.userService
      .getUsersAsObservable()
      .pipe(untilDestroyed(this))
      .subscribe((users) => {
        this.users = users;
        this.handleProcessingUsers(users, this._infoUnit);
      });
  }

  private createInitialForm() {
    this.formGroup100 = this.formService.getBlankForm100();
    this.formGroup150 = this.formService.getBlankForm150();
    this.formGroupDetailsDates = this.formService.getBlankDetailsAccounting();
    this.createForm200();

    this.formChanged = false;
    this.form100IsChanged = false;
    this.form150IsChanged = false;

    this.formAccounting.valueChanges.pipe(untilDestroyed(this)).subscribe((value: JournalEntryAccounting) => {
      if (value) {
        this.accountingData = { ...value };
        if (value.preliminaryVatReturnDate) {
          this.accountingData.preliminaryVatReturnDate = {
            ...value.preliminaryVatReturnDate,
          };
        }
      }
    });

    this.formGroupDetailsDates.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.handleFormsChanges();
      // detectChanges used to get rid of 'ExpressionChangedAfterItHasBeenCheckedError' error for 'mat-expansion-panel-header' height
      this.changeRef.detectChanges();
    });
    this.formGroup100.valueChanges.pipe(untilDestroyed(this)).subscribe(this.handleFormsChanges);
    this.formGroup150.valueChanges.pipe(untilDestroyed(this)).subscribe(this.handleFormsChanges);
  }

  get formPositions() {
    return this.formGroup200.get('positions') as FormArray;
  }

  get formAccounting() {
    return this.formGroupDetailsDates.get('accounting') as FormGroup;
  }

  get formContract() {
    return this.formGroupDetailsDates.get('contract') as FormGroup;
  }

  get formPartner() {
    return this.formGroup150.get('partner') as FormGroup;
  }

  private createForm200() {
    if (!this.isJournalEntries) {
      const { status, lineItems } = this._infoUnit;

      this.isFilledFromOCR = !!(status < InfoUnitStatus.ASCERTAINED && lineItems && lineItems.length);
      this.formGroup200 = this.isFilledFromOCR
        ? this.formService.getPrePopulatedDetailsForm(lineItems)
        : this.formService.getBlankDetailsForm();
    }
    this.form200IsChanged = false;
    if (this.form200Subscription) {
      this.form200Subscription.unsubscribe();
    }
    this.form200Subscription = this.formGroup200.valueChanges.pipe(untilDestroyed(this)).subscribe((res) => {
      this.isFilledFromOCR = this.isFilledFromOCR && this.formGroup200.pristine;
      this.handleFormsChanges();
      // detectChanges used to get rid of 'ExpressionChangedAfterItHasBeenCheckedError' error for 'mat-expansion-panel-header' height
      this.changeRef.detectChanges();
    });
  }

  private detectCommonRefObjects(iuArray: InformationUnit[] = []) {
    return iuArray.reduce(
      (acc, item) => (acc > -1 && acc === item.refObjectId ? acc : null),
      iuArray[0].refObjectId,
    );
  }

  private detectCommonCategory(iuArray: InformationUnit[] = []) {
    return iuArray.reduce((acc, item) => (!!acc && acc === item.category ? acc : null), iuArray[0].category);
  }

  private detectCommonPartnerId(iuArray: InformationUnit[] = []): number {
    const infoUnitsCopy = iuArray.map((infoUnit) => ({ ...infoUnit }));

    return infoUnitsCopy.reduce(
      (acc, item) => (acc > -1 && acc === item.partnerId ? acc : null),
      infoUnitsCopy[0].partnerId,
    );
  }

  @Debounce(5)
  private storeLastFormData() {
    this.previousFormsValueByForm = this.getFormsDataAsAStringArray();
    this.handleFormsChanges();
  }

  private getFormsDataAsAString() {
    return this.getFormsDataAsAStringArray().join('');
  }

  private getFormsDataAsAStringArray() {
    return [
      {
        value: {
          ...this.formGroup100.value,
          paymentMethod: this.paymentMethod,
          selectedRefObjectId: this.selectedRefObjectId,
          selectedCategory: this.selectedCategoryName,
        },
      },
      this.formGroup150,
      this.formGroup200,
      this.formGroupDetailsDates,
    ].map((form) => hash(this.utils.removeEmptyFieldsFromObject(form.value)));
  }

  private wasSomeFormsDataChanged() {
    const someWasTouched = [
      this.formGroup100.touched,
      this.formGroup150.touched,
      !this.formGroup200.pristine,
      this.formGroupDetailsDates.touched,
    ].some((val) => val);
    return this.previousFormsValueByForm.every((val) => val === null)
      ? false
      : this.previousFormsValueByForm.join('') !== this.getFormsDataAsAString() && someWasTouched;
  }

  private wasFormDataChanged(form: 0 | 1 | 2 | 3) {
    const previous = this.previousFormsValueByForm[form];
    return previous === null ? false : this.getFormsDataAsAStringArray()[form] !== previous;
  }

  private updateForm(iu) {
    const preliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(
      iu.accounting.preliminaryVatReturnDate,
    );
    const accounting = { ...iu.accounting, preliminaryVatReturnDate };
    const infoUnit = { ...iu, accounting };
    this.selectedCategoryName = infoUnit.category;
    this.selectedRefObjectId = infoUnit.refObjectId;
    this.paymentAccountObj = {
      type: infoUnit.paymentAccountType,
      id: infoUnit.paymentAccountId,
    };

    this.handleCategoryType(this.selectedCategoryName);
    this.checkPartnerPanelState(this.selectedCategoryName);

    this.formGroup100.patchValue(infoUnit);
    this.formGroup150.patchValue(infoUnit);
    this.formGroup200.patchValue(infoUnit);
    this.formGroupDetailsDates.patchValue(infoUnit);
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
      this.formGroup100.patchValue({ category, refObjectId });
      if (partnerId) {
        this.formGroup150.patchValue({ partnerId });
      }
    }, 40);

    this.checkPartnerPanelState(category);
  }

  checkInfoUnitStatus(status) {
    if (status < InfoUnitStatus.PRE_ASCERTAINED) {
      this.preRegistrationPanelState = true;
      this.partnerPanelState = false;
      this.detailsRegistrationPanelState = false;
    }
    if (status >= InfoUnitStatus.PRE_ASCERTAINED && status < InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
      // here we don't set 'partnerPanelState' to 'true',
      // because we can select partner from dropdown without collapsing panel
      this.preRegistrationPanelState = false;
      this.detailsRegistrationPanelState = false;
    }
    if (status >= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER && status < InfoUnitStatus.ASCERTAINED) {
      this.preRegistrationPanelState = false;
      this.detailsRegistrationPanelState = true;
    }
    if (status >= InfoUnitStatus.ASCERTAINED && !this.isJournalEntries) {
      this.preRegistrationPanelState = false;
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

  private getFormValues() {
    const { status, scheduledPayments } = this._infoUnit;

    if (status >= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
      const { invoiceNumber, notes, contract } = this.formGroupDetailsDates.value;
      const {
        currency,
        documentDate,
        dueDate,
        preliminaryVatReturnDate,
        serviceDateStart,
        serviceDateEnd,
      } = this.formAccounting.value;
      const accounting = {
        currency,
        preliminaryVatReturnDate: this.formService.getPreliminaryVatReturnDate(preliminaryVatReturnDate),
        documentDate: this.formatDate(documentDate),
        dueDate: this.formatDate(dueDate),
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
      };
      return {
        ...this.formGroup100.getRawValue(),
        notes,
        contract,
        accounting,
        invoiceNumber,
        scheduledPayments,
      };
    }
    return { ...this.formGroup100.getRawValue(), accounting: {} };
  }

  getCurrentFormStatus() {
    if (this._infoUnit.status > InfoUnitStatus.ASCERTAINED) {
      return this._infoUnit.status;
    }
    if (
      ((this.formGroup100.touched && this.formGroup150.touched) ||
        (this._infoUnit.status >= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER &&
          this._infoUnit.status <= InfoUnitStatus.ASCERTAINED)) &&
      (((!this.formGroup200.invalid || this.formGroup200.touched) && this.isJournalEntries) ||
        (this._infoUnit.scheduledPayments && this._infoUnit.scheduledPayments.length))
    ) {
      return InfoUnitStatus.ASCERTAINED;
    }
    if ((this.formGroup100.touched && this.formGroup150.touched) || this._infoUnit.partnerId) {
      return InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER;
    }
    return InfoUnitStatus.PRE_ASCERTAINED;
  }

  getJournalEntries() {
    const accountingData = {
      ...this.formGroupDetailsDates.value,
      accounting: this.formAccounting.value,
    };
    if (!this.formGroup200.invalid) {
      return this.getJournalEntriesFormData({
        ...this.formGroup200.value,
        ...accountingData,
      });
    }
    // creating blank journalEntry to store nothing if a partner not selected
    return this.getJournalEntriesFormData({
      ...this.formService.getBlankDetailsForm().value,
      ...accountingData,
    });
  }

  private getJournalEntriesFormData(source) {
    const partner = this.formGroup150.get('partner').value;
    return {
      value: this.formService.getAccountingData(source, partner, JournalEntrySourceType.UPV),
      isFormChanged: this.formGroup200.touched,
    };
  }

  private getPartner() {
    const partnerForm = this.formGroup150.controls.partner as FormGroup;
    return {
      value: this.formService.getPartnerBankConnections(partnerForm),
      isFormChanged: this.form150IsChanged,
    };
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
      partnerForm.reset();
      partnerForm.patchValue(partner);
      this.formService.setPartnerBankConnections(partner, partnerForm);
    }
  }

  private validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof FormArray) {
        // eslint-disable-next-line no-restricted-syntax
        for (const control1 of control.controls) {
          if (control1 instanceof FormControl) {
            control1.markAsTouched({ onlySelf: true });
          }
          if (control1 instanceof FormGroup) {
            this.validateAllFormFields(control1);
          }
        }
      }
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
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
    if (this.isImportantDocument) {
      if (this.formGroup100.valid) {
        this.saveInfoUnit(status);
      } else {
        this.preRegistrationPanelState = true;
        this.validateAllFormFields(this.formGroup100);
      }
    } else if (status === InfoUnitStatus.PRE_ASCERTAINED) {
      if (this.formGroup100.valid) {
        this.saveInfoUnit(status);
      } else {
        this.preRegistrationPanelState = true;
        this.validateAllFormFields(this.formGroup100);
      }
    } else if (status === InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
      if (this.formGroup100.valid && this.formGroup150.controls.partner.get('company').valid) {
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
    } else if (status >= InfoUnitStatus.ASCERTAINED) {
      if (
        this.formGroup100.valid &&
        this.formGroup150.controls.partner.get('company').valid &&
        this.formGroup200.valid
      ) {
        this.saveInfoUnit(status);
      } else {
        if (this.formGroup100.invalid) {
          this.preRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup100);
        }
        this.validateFromPreAscertainmentFields();
      }
    } else {
      this.saveInfoUnit(status);
    }
  }

  validateFromPreAscertainmentFields() {
    if (this.formGroup150.invalid) {
      this.validateAllFormFields(this.formGroup150);
      this.checkPartnerSelectStatus();
    }
    if (this.formGroup200.invalid) {
      this.detailsRegistrationPanelState = true;
      this.validateAllFormFields(this.formGroup200);
    }
    if (this.formGroupDetailsDates.invalid) {
      this.detailsRegistrationPanelState = true;
      this.validateAllFormFields(this.formGroupDetailsDates);
    }
  }

  canSaveInfoUnit(status) {
    if (this.isImportantDocument) {
      this.validateAllFormFields(this.formGroup100);
      return this.formGroup100.valid;
    }
    if (status >= InfoUnitStatus.ASCERTAINED) {
      this.validateFromPreAscertainmentFields();
      return (
        this.formGroup150.valid &&
        (this.formGroup200.disabled || this.formGroup200.valid) &&
        this.formGroupDetailsDates.valid
      );
    }
    return true;
  }

  handlePaymentScheduleUpdate(scheduledPayments: PaymentSchedule[]) {
    const { id } = this._infoUnit;
    const status =
      scheduledPayments.length || this.isJournalEntries
        ? Math.max(this._infoUnit.status, InfoUnitStatus.ASCERTAINED)
        : InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER;

    this.infoUnitService.save({
      ...this.getFormValues(),
      id,
      scheduledPayments,
      status,
    });
  }

  hideInfoUnit() {
    this.infoUnitService.save({
      ...this._infoUnit,
      ...this.getFormValues(),
      accounting: null,
      hiddenOnUPV: true,
    });
  }

  async saveInfoUnit(status: number, id?: number): Promise<any> {
    const formValues = this.getFormValues();
    const journalEntries = this.getJournalEntries();
    const orphanedEntries =
      (this.refObjectTypeWasChanged || this.isImportantDocument) && !!this.isJournalEntriesExist();
    const confirmed = orphanedEntries
      ? await this.confirmDialogService.open('views.dialogues.confirmRefObjectChange').toPromise()
      : true;
    if (orphanedEntries) {
      formValues.scheduledPayments = [];
    }
    this.isJournalEntries = !!this.isJournalEntriesExist() && !orphanedEntries;

    const hasPartner = this.isPartnerExist();
    const partner = this.getPartner();

    // if it's a new partner creation then reset form
    if (hasPartner && !partner.value.id && !this.isPartnerNameExist) {
      this.formGroup150.reset();
    }

    if (confirmed) {
      return this.infoUnitService
        .saveInfoUnit(
          id ? { ...this.getFormValues(), id } : this.getFormValues(),
          journalEntries,
          partner,
          this.isPartnerNameExist,
          this.isJournalEntries ? Math.max(status, InfoUnitStatus.ASCERTAINED) : status,
          { clearJournalEntries: orphanedEntries, hasPartner },
        )
        .pipe(tap(() => this.storeLastFormData()))
        .toPromise();
    }
    return Promise.resolve(false);
  }

  private isPartnerExist() {
    const partner = this.getPartner();
    return !!partner.value.company;
  }

  private isJournalEntriesExist() {
    const { value = [] } = this.getJournalEntries();

    return value.some((entry) => !!entry.id);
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
    }, 100);
  }

  setDetailsPanelState(state: 'disable' | 'enable') {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.isDetailsPanelDisabled = state === 'disable';
      this.formAccounting[state]();
      if (this.formContract) {
        this.formContract[state]();
      }
      this.formGroup200[state]();
    }, 100);
  }

  checkPartnerPanelState(isValue) {
    if (!isValue) {
      this.setPartnerPanelState('disable');
    } else {
      this.setPartnerPanelState('enable');
    }
  }

  checkDetailsPanelStateByStatus(status: number) {
    if (status < InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
      this.setDetailsPanelState('disable');
    } else {
      this.setDetailsPanelState('enable');
    }
  }

  checkDetailsPanelState(selectedRefObjectId: number) {
    if (this._infoUnit.status >= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
      if (this._infoUnit && this._infoUnit.refObjectId !== selectedRefObjectId) {
        this.setDetailsPanelState('disable');
      } else {
        this.setDetailsPanelState('enable');
      }
    }
  }

  changePartnerName(isExist) {
    this.isPartnerNameExist = isExist;
  }

  selectRefObject(refObject) {
    if (this.selectedRefObjectId && refObject && this.selectedRefObjectId !== refObject.id) {
      this.clearCostCenters();
    }
    this.selectedRefObjectId = refObject.id;
    this.handleFormsChanges();
    this.onSelectRefObject.emit(this.selectedRefObjectId);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
    this.checkDetailsPanelState(this.selectedRefObjectId);
  }

  onChangeCategory(category) {
    this.checkPartnerPanelState(category);
    if (
      this.infoUnitService.isCategoryTypeChanged(this.selectedCategoryName, category ? category.name : null)
    ) {
      this.formGroup150.reset();
    }
    this.selectedCategoryName = category ? category.name : null;
    this.handleFormsChanges();
    this.handleCategoryType(this.selectedCategoryName);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  handleCategoryType(categoryName) {
    const dueDate = this.formAccounting.get('dueDate');
    const year = this.formAccounting.controls.preliminaryVatReturnDate.get('year');
    const month = this.formAccounting.controls.preliminaryVatReturnDate.get('month');
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(categoryName);

    if (this.infoUnitService.isCategoryContract(categoryName)) {
      this.formGroupDetailsDates.addControl('contract', this.formService.getBlankContract());
      this.formGroupDetailsDates.addControl('notes', new FormControl(null));
      this.formGroupDetailsDates.removeControl('invoiceNumber');
      dueDate.clearValidators();
      year.clearValidators();
      month.clearValidators();
    } else {
      if (!this.formGroupDetailsDates.get('invoiceNumber')) {
        this.formGroupDetailsDates.addControl('invoiceNumber', new FormControl(null));
      }
      this.formGroupDetailsDates.removeControl('contract');
      this.formGroupDetailsDates.removeControl('notes');
      dueDate.setValidators([Validators.required]);
      year.setValidators([Validators.required]);
      month.setValidators([Validators.required]);
      if (!year.value || !month.value) {
        if (this._infoUnit.accounting.preliminaryVatReturnDate) {
          const preliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(
            this._infoUnit.accounting.preliminaryVatReturnDate,
          );
          this.formAccounting.controls.preliminaryVatReturnDate.patchValue(preliminaryVatReturnDate);
        }
      }
    }
    dueDate.updateValueAndValidity();
    year.updateValueAndValidity();
    month.updateValueAndValidity();
  }

  selectPaymentMethod(method) {
    this.paymentMethod = method;
    this.setPaymentMethod(this.paymentMethod);
  }

  setPaymentMethod(account) {
    const { paymentAccountId } = this.formGroup100.controls;
    const { paymentAccountType } = this.formGroup100.controls;
    if (account) {
      paymentAccountId.patchValue(account.id);
      paymentAccountType.patchValue(account.accountType);
    } else {
      paymentAccountId.patchValue(null);
      paymentAccountType.patchValue(null);
    }
  }

  onChangeCost1(cost) {
    this.cost1 = cost;
  }

  onChangeCost2(cost) {
    this.cost2 = cost;
  }

  clearCostCenters() {
    const { costCenter1Id } = this.formGroup100.controls;
    const { costCenter2Id } = this.formGroup100.controls;
    costCenter1Id.patchValue(null);
    costCenter2Id.patchValue(null);
    this.clearCostsValues();
  }

  clearCostsValues() {
    this.cost1 = null;
    this.cost2 = null;
  }

  getTotalAmount(amount) {
    this.totalAmount = amount;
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
        return !(
          this.isJournalEntries &&
          (this.formGroup150.controls.partnerId.value ||
            this.formGroup150.controls.partner.get('company').valid)
        );
      }
      return !(this.isJournalEntries && form.valid);
    }
    if (form.controls.partnerId) {
      return !(
        this.formGroup150.controls.partnerId.value || this.formGroup150.controls.partner.get('company').valid
      );
    }
    return form.invalid;
  }

  isDebtor(category) {
    return this.infoUnitService.isDebtor(category);
  }

  handleUserRights(refObjectId, category) {
    this.infoUnitPermissionsService.setUserPermissions(refObjectId, category);
    this.hasAscertainmentRights = this.infoUnitPermissionsService.checkAscertainmentRights();
    this.hasValidateRights = this.infoUnitPermissionsService.checkValidateRights();
    this.hasApprovePaymentsRights = this.infoUnitPermissionsService.checkApprovePaymentsRights();
    this.hasPayRights = this.infoUnitPermissionsService.checkPayRights();
  }

  handleProcessingUsers(users, infoUnit) {
    if (users && users.length && infoUnit && infoUnit.processingUserIds) {
      this.processingUsers = users.filter((item) => infoUnit.processingUserIds.includes(item.id));
    }
  }

  statusChanges(infoUnit) {
    if (infoUnit && infoUnit.status >= InfoUnitStatus.ASCERTAINMENT_VALIDATED) {
      const { statusChanges } = infoUnit;
      this.statusChange300 = statusChanges.find(
        (item) => item.newStatus === InfoUnitStatus.ASCERTAINMENT_VALIDATED,
      );
      this.statusChange400 = statusChanges.find(
        (item) => item.newStatus === InfoUnitStatus.SERVICE_VALIDATED,
      );
    } else {
      this.statusChange300 = null;
      this.statusChange400 = null;
    }
  }
}
