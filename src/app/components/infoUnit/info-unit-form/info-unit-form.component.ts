import { PartnerFieldsContainer } from '@app/components/forms/partner-fields/partner-fields.container';
import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ChangeDetectorRef } from '@angular/core';
import Debounce, { debounce } from 'debounce-decorator';
import { MatButton } from '@angular/material/button';
import { FormGroup, FormArray } from '@angular/forms';
import {
  InfoUnitService,
  InfoUnitPermissionsService,
  FormService,
  UtilsService,
  UserService,
  RefObjectService,
  PartnerService,
} from '@app/core/services';
import {
  Account,
  Partner,
  InformationUnit,
  PartnerType,
  CashBook,
  CostCenter,
  User,
  JournalEntryAccounting,
  ScheduledPayment,
  PaymentAccountObj,
  StatusChanges,
  JournalEntrySourceType,
  JournalEntry,
  BankAccount,
  RefObject,
  Category,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
} from '@app/core/models';
import hash from 'hash-it';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, Subscription } from 'rxjs';
import { PartnersSelectContainer } from '../../partners-select/partners-select.container';
import { DetailsRegistrationDatesComponent } from '../../forms/details-registration-dates/details-registration-dates.component';
import { PreRegistrationFormComponent } from '../../forms/pre-registration-form/pre-registration-form.component';

declare interface InfoUnitSaveSettings {
  id?: number;
  orphanedEntries?: boolean;
  notify?: boolean;
}

@UntilDestroy()
@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss'],
})
export class InfoUnitFormComponent implements OnInit {
  readonly UPV_SOURCE_TYPE = JournalEntrySourceType.UPV;

  formGroup: FormGroup;

  formGroup200: FormGroup;

  formChanged = false;

  form200IsChanged = false;

  isRefObjectTypePerson = false;

  private previousForms200Value: number = null;

  private form200Subscription: Subscription;

  private scheduledPaymentsForUpdate: ScheduledPayment[] = null;

  selectedPartner: Partner = null;

  selectedPartnerId: number = null;

  isPartnerDisabled = false;

  _infoUnit: InformationUnit;

  users: User[] = [];

  processingUsers: User[] = [];

  accountingData: JournalEntryAccounting;

  cost1: CostCenter = null;

  cost2: CostCenter = null;

  isPartnerNameExist = false;

  paymentMethod: BankAccount | CashBook;

  totalAmount: number | null;

  partnerType = PartnerType;

  paymentAccountObj: PaymentAccountObj;

  isContract = false;

  isImportantDocument = false;

  isApplicableForReverseCharge = false;

  accountFormName: 'gegenKonto' | 'konto' = 'konto';

  isMultipleForm = false;

  isPaid = false;

  isFilledFromOCR = false;

  isInScheduledPaymentMode = false;

  isJournalEntries = false;

  isDetailsPanelDisabled = false;

  partnerPanelState = false;

  preRegistrationPanelState = false;

  detailsRegistrationPanelState = false;

  hasAscertainmentRights = false;

  hasValidateRights = false;

  hasApprovePaymentsRights = false;

  selectedRefObjectId: number;

  selectedCategoryName: string;

  statusChange300: StatusChanges = null;

  statusChange400: StatusChanges = null;

  infoUnitStatusNumber = InfoUnitStatusNumber;

  infoUnitStatusString = InfoUnitStatusString;

  isReverseChargeTaxGroupType: boolean;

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
      this.setPanelsStateAccordingInfoUnitStatus();
      this.totalAmount = null;
      this.isPaid = this._infoUnit.paid;
      this.isJournalEntries = false;
      this.handleProcessingUsers(this.users, this._infoUnit);
      this.statusChanges(this._infoUnit);
      this.storeLastFormData();
    }
  }

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    this.isJournalEntries = !!journalEntries?.length;
    if (this.isJournalEntries && this.isMultipleForm === false) {
      this.isFilledFromOCR = false;
      this.formService.setAccountingData(journalEntries, this.formGroup200, this.UPV_SOURCE_TYPE);
    } else {
      // cleared form if we moved from selected infoUnit with journal entries
      this.createForm200();
      setTimeout(() => this.storeLastFormData(), 10);
    }
  }

  @Input() accounts: Account[];

  @Input() isLoading: boolean;

  @Input() isUpdating: boolean;

  @Input() refObjectTypeWasChanged: boolean;

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Output() isChanged = new EventEmitter<boolean>();

  @Output() selectRefObject = new EventEmitter<number>();

  @Output() infoUnitWasShared = new EventEmitter<void>();

  @ViewChild('preRegistrationProceedBtn') preRegistrationProceedBtn: MatButton;

  @ViewChild('detailsRegistrationProceedBtn')
  detailsRegistrationProceedBtn: MatButton;

  @ViewChild('preRegistrationForm') preRegistrationForm: PreRegistrationFormComponent;

  @ViewChild('partnerFieldsContainer') partnerFieldsContainer: PartnerFieldsContainer;

  @ViewChild('partnerSelect') partnerSelect: PartnersSelectContainer;

  @ViewChild('detailsRegistrationDates') detailsRegistrationDates: DetailsRegistrationDatesComponent;

  handleFormsChanges = debounce(() => {
    this.form200IsChanged = this.wasForm200DataChanged() && !this.formGroup200.pristine;
    this.formChanged = this.isMultipleForm ? false : this.wasSomeFormsDataChanged();
    this.isChanged.emit(this.formChanged);
  }, 10);

  constructor(
    private formService: FormService,
    private utils: UtilsService,
    private infoUnitService: InfoUnitService,
    private infoUnitPermissionsService: InfoUnitPermissionsService,
    private confirmDialogService: ConfirmDialogService,
    private userService: UserService,
    private refObjectService: RefObjectService,
    private changeRef: ChangeDetectorRef,
    private partnerService: PartnerService,
  ) {}

  ngOnInit(): void {
    this.userService
      .getUsersAsObservable()
      .pipe(untilDestroyed(this))
      .subscribe((users) => {
        this.users = users;
        this.handleProcessingUsers(users, this._infoUnit);
      });
  }

  private createInitialForm() {
    this.createForm200();
    this.formChanged = false;
  }

  get formPositions(): FormArray {
    return this.formGroup200.get('positions') as FormArray;
  }

  private createForm200() {
    if (!this.isJournalEntries) {
      const { status, lineItems } = this._infoUnit;

      this.isFilledFromOCR = !!(
        InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED && lineItems?.length
      );
      this.formGroup200 = this.isFilledFromOCR
        ? this.formService.getPrePopulatedDetailsForm(lineItems)
        : this.formService.getBlankDetailsForm(this.UPV_SOURCE_TYPE);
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
    this.preRegistrationForm?.resetChangeDetection();
    this.detailsRegistrationDates?.resetChangeDetection();
    this.previousForms200Value = this.getForm200Hash();
    this.handleFormsChanges();
  }

  private getForm200Hash() {
    return hash(this.utils.removeEmptyFieldsFromObject(this.formGroup200.getRawValue()));
  }

  private wasSomeFormsDataChanged() {
    const wasChangeDetectedFormChanged = [
      this.preRegistrationForm.isChanged,
      this.partnerFieldsContainer?.isChanged,
      this.detailsRegistrationDates?.isChanged,
      this.selectedPartnerId !== this._infoUnit.partnerId,
    ].some((val) => val);

    return wasChangeDetectedFormChanged || (this.wasForm200DataChanged() && !this.formGroup200.pristine);
  }

  private wasForm200DataChanged() {
    return this.previousForms200Value ? this.getForm200Hash() !== this.previousForms200Value : false;
  }

  private updateForm(iu: InformationUnit) {
    const preliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(
      iu.accounting.preliminaryVatReturnDate,
    );
    const accounting = { ...iu.accounting, preliminaryVatReturnDate };
    const infoUnit = { ...iu, accounting };
    const { partnerId, category, refObjectId } = infoUnit;

    this.selectedCategoryName = category;
    this.selectedRefObjectId = refObjectId;
    this.paymentAccountObj = {
      type: infoUnit.paymentAccountType,
      id: infoUnit.paymentAccountId,
    };

    this.handleCategoryType(this.selectedCategoryName);

    this.partnerFieldsContainer?.reset();
    this.partnerSelect?.reset();
    this.selectedPartner = null;
    if (partnerId && partnerId === this.selectedPartnerId) {
      this.selectedPartner = { ...this.partnerService.getPartnerByID(partnerId) };
    }
    this.selectedPartnerId = partnerId;
    this.setPartnerPanelState(this.selectedCategoryName);

    this.formGroup200.patchValue(infoUnit);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(infoUnit.refObjectId);
  }

  updateFormOnMultipleSelection(infoUnits: InformationUnit[]): void {
    const refObjectId = this.detectCommonRefObjects(infoUnits);
    const category = this.detectCommonCategory(infoUnits);
    let partnerId: number;
    if (category) {
      partnerId = this.detectCommonPartnerId(infoUnits);
    }

    // setTimeout to get rid of "expression has changed" error
    setTimeout(() => {
      this.preRegistrationForm.patchValue({ category, refObjectId });
      if (partnerId) {
        this.partnerFieldsContainer?.reset();
        this.selectedPartnerId = partnerId;
      }
    }, 40);

    this.setPartnerPanelState(category);
  }

  addNewPartner(): void {
    this.partnerFieldsContainer?.reset();
    this.selectedPartnerId = null;
    this.partnerPanelState = true;
    this.handlePreRegistrationValidation();
  }

  handleDateChanges(value: { accounting: JournalEntryAccounting }): void {
    if (!value) return;

    const { accounting } = value;
    if (accounting) {
      this.accountingData = { ...accounting };
      if (accounting.preliminaryVatReturnDate) {
        this.accountingData.preliminaryVatReturnDate = {
          ...accounting.preliminaryVatReturnDate,
        };
      }
    }
    this.handleFormsChanges();
  }

  private getFormValues() {
    const { status, id } = this._infoUnit;
    const scheduledPayments = this.scheduledPaymentsForUpdate || this._infoUnit.scheduledPayments;

    if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
      !this.isImportantDocument
    ) {
      const { invoiceNumber, notes, contract, accounting: acc } = this.detailsRegistrationDates?.value || {};
      const { currency, documentDate, dueDate, preliminaryVatReturnDate, serviceDateStart, serviceDateEnd } =
        acc;
      const accounting = {
        currency,
        preliminaryVatReturnDate: this.formService.getPreliminaryVatReturnDate(preliminaryVatReturnDate),
        documentDate: this.formatDate(documentDate),
        dueDate: this.formatDate(dueDate),
        serviceDateStart: this.formatDate(serviceDateStart),
        serviceDateEnd: this.formatDate(serviceDateEnd),
      };
      if (contract) {
        contract.latestTerminationDate = this.formatDate(contract.latestTerminationDate);
        contract.resubmissionDate = this.formatDate(contract.resubmissionDate);
      }

      return {
        ...this.preRegistrationForm.value,
        id,
        notes,
        contract,
        accounting,
        invoiceNumber,
        scheduledPayments,
      };
    }
    return { ...this.preRegistrationForm.value, id, accounting: {} };
  }

  getCurrentFormStatus(): InfoUnitStatusString {
    let status: InfoUnitStatusString;
    const partner = this.getPartner();
    const { id, company } = partner.value || {};

    if (
      InfoUnitStatusNumber[this._infoUnit.status] >= InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
      (this.formGroup200.valid ||
        this.isJournalEntries ||
        this._infoUnit.scheduledPayments?.length ||
        this.scheduledPaymentsForUpdate?.length)
    ) {
      status = InfoUnitStatusString.ASCERTAINED;
    } else if ((id ?? company) || partner.isFormChanged || this._infoUnit.partnerId) {
      status = InfoUnitStatusString.PRE_ASCERTAINED_HAS_PARTNER;
    } else {
      status = InfoUnitStatusString.PRE_ASCERTAINED;
    }
    return InfoUnitStatusNumber[this._infoUnit.status] > InfoUnitStatusNumber[status]
      ? this._infoUnit.status
      : status;
  }

  getJournalEntries(): { value: JournalEntry[]; isFormChanged: boolean } {
    const accountingData = {
      ...this.detailsRegistrationDates?.value,
      accounting: this.detailsRegistrationDates?.value.accounting,
    };
    if (!this.formGroup200.invalid) {
      return this.getJournalEntriesFormData({
        ...this.formGroup200.value,
        ...accountingData,
      });
    }
    // creating blank journalEntry to store nothing if a partner not selected
    return this.getJournalEntriesFormData({
      ...this.formService.getBlankDetailsForm(this.UPV_SOURCE_TYPE).value,
      ...accountingData,
    });
  }

  private getJournalEntriesFormData(source) {
    const partner = this.partnerFieldsContainer.value;
    return {
      value: this.formService.getAccountingData(
        source,
        this.UPV_SOURCE_TYPE,
        this._infoUnit.refObjectId,
        partner,
        this.accountFormName !== 'konto',
        this.selectedCategoryName,
      ),
      isFormChanged: this.formGroup200.touched,
    };
  }

  private getPartner() {
    return {
      value: this.partnerFieldsContainer.value,
      isFormChanged: this.partnerFieldsContainer.isChanged,
    };
  }

  formatDate(date: string): string {
    return this.utils.ensureDateIsInString(date);
  }

  onDeleteJournalEntry(entryId: number): void {
    this.infoUnitService.deleteJournalEntries([entryId]);
  }

  setPartner(partner: Partner): void {
    if (partner) {
      this.selectedPartner = { ...partner };
      this.selectedPartnerId = this.selectedPartner.id;
    } else {
      this.selectedPartner = null;
    }
    this.handleFormsChanges();
    this.changeRef.detectChanges();
  }

  private checkDetailsPanelState(status: string = this._infoUnit?.status) {
    const detailsPanelState =
      // eslint-disable-next-line no-nested-ternary
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER
        ? true
        : this._infoUnit?.refObjectId !== this.selectedRefObjectId;
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.isDetailsPanelDisabled = detailsPanelState;
      if (detailsPanelState) {
        this.formGroup200.disable();
      } else {
        this.formGroup200.enable();
      }
    }, 100);
  }

  private setPanelsStateAccordingInfoUnitStatus(status = this._infoUnit?.status) {
    if (InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED) {
      this.preRegistrationPanelState = true;
      this.partnerPanelState = false;
      this.detailsRegistrationPanelState = false;
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER
    ) {
      // here we don't set 'partnerPanelState' to 'true',
      // because we can select partner from dropdown without collapsing panel
      this.preRegistrationPanelState = false;
      this.detailsRegistrationPanelState = false;
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED
    ) {
      this.preRegistrationPanelState = false;
      this.detailsRegistrationPanelState = true;
    } else if (InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED && !this.isJournalEntries) {
      this.preRegistrationPanelState = false;
      this.detailsRegistrationPanelState = false;
      this.partnerPanelState = false;
    }
    this.checkDetailsPanelState(status);
  }

  async proceed(
    s: InfoUnitStatusString = InfoUnitStatusString.UPLOADED,
    settings: InfoUnitSaveSettings = {},
  ): Promise<void | Observable<InformationUnit>> {
    // this needed to allow the explicit status change (increase)
    let status =
      InfoUnitStatusNumber[this.getCurrentFormStatus()] > InfoUnitStatusNumber[s]
        ? this.getCurrentFormStatus()
        : s;
    const canSave = this.canSaveInfoUnit(status);

    // if we unable to save terminating execution and highlighting the required fields
    if (!canSave) return this.validateFromFieldsAccordingStatus(status);

    const orphanedEntries =
      (this.refObjectTypeWasChanged || this.isImportantDocument) && this.isJournalEntriesExist();

    if (orphanedEntries) {
      // if there are the orphaned journalEntries we ask user to confirm their deletion
      if (!(await this.confirmDialogService.open('views.dialogues.confirmRefObjectChange').toPromise())) {
        return null;
      }

      // leaving only existing journalEntry Ids
      const journalEntryIds = this.getJournalEntries()
        .value.filter((item) => item.id)
        .map((item) => item.id);

      if (journalEntryIds.length) {
        await this.infoUnitService.deleteJournalEntries(journalEntryIds);
      }
      this.scheduledPaymentsForUpdate = [];

      // we need to decrease the status to be less than 200
      status = this.isPartnerExist()
        ? InfoUnitStatusString.PRE_ASCERTAINED_HAS_PARTNER
        : InfoUnitStatusString.PRE_ASCERTAINED;
    }

    return this.saveInfoUnit(status, { ...settings, orphanedEntries });
  }

  private validateFromFieldsAccordingStatus(status: InfoUnitStatusString) {
    if (status === InfoUnitStatusString.PRE_ASCERTAINED || this.isImportantDocument) {
      this.handlePreRegistrationValidation();
    } else if (status === InfoUnitStatusString.PRE_ASCERTAINED_HAS_PARTNER) {
      this.handlePreRegistrationValidation();
      this.handlePartnerValidation();
    } else if (InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED) {
      this.handlePartnerValidation();
      this.handleDetailsRegistrationValidation();
      this.handleAccountingValidation();
    }
  }

  private handlePreRegistrationValidation() {
    if (!this.preRegistrationForm.isValid) {
      this.preRegistrationPanelState = true;
      this.preRegistrationForm.validate();
    }
  }

  private handlePartnerValidation() {
    if (!this.partnerFieldsContainer.isValid) {
      this.partnerFieldsContainer.validate();
      this.partnerSelect.validate();
      this.checkPartnerSelectStatus();
    }
  }

  private handleDetailsRegistrationValidation() {
    if (this.formGroup200.invalid) {
      this.detailsRegistrationPanelState = true;
      this.formService.validateAllFormFields(this.formGroup200);
    }
  }

  private handleAccountingValidation() {
    this.detailsRegistrationDates.validate();
  }

  private canSaveInfoUnit(status: InfoUnitStatusString) {
    if (this.isImportantDocument) {
      this.preRegistrationForm.validate();
      return this.preRegistrationForm.isValid;
    }
    if (status === InfoUnitStatusString.PRE_ASCERTAINED_HAS_PARTNER) {
      this.partnerFieldsContainer.validate();
      return this.preRegistrationForm.isValid && this.partnerFieldsContainer.isValid;
    }
    if (InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED) {
      return (
        this.partnerFieldsContainer.isValid &&
        (this.formGroup200.disabled ||
          this.formGroup200.valid ||
          this._infoUnit.scheduledPayments?.length ||
          this.scheduledPaymentsForUpdate) &&
        this.detailsRegistrationDates.isValid
      );
    }
    return true;
  }

  handlePaymentScheduleUpdate(scheduledPayments: ScheduledPayment[]): void {
    this.scheduledPaymentsForUpdate = scheduledPayments;
    this.proceed();
  }

  hideInfoUnit(): void {
    this.infoUnitWasShared.emit();
    this.infoUnitService.save({
      ...this._infoUnit,
      ...this.getFormValues(),
      accounting: null,
      hiddenOnUpv: true,
    });
  }

  saveInfoUnit(
    status: InfoUnitStatusString,
    settings: InfoUnitSaveSettings = {},
  ): Promise<Observable<InformationUnit>> {
    const { id, orphanedEntries } = settings;
    const formValues = this.getFormValues();
    const journalEntries = orphanedEntries ? null : this.getJournalEntries();
    const partner = this.getPartner();

    this.isJournalEntries = !orphanedEntries && this.isJournalEntriesExist();

    // if it's a new partner creation then reset form
    if (this.isPartnerExist() && !partner.value.id && !this.isPartnerNameExist) {
      this.partnerFieldsContainer.reset();
    }
    this.scheduledPaymentsForUpdate = null;

    return this.infoUnitService.saveInfoUnit(
      id ? { ...formValues, id } : formValues,
      journalEntries,
      partner,
      this.isPartnerNameExist,
      status,
      settings,
    );
  }

  private isPartnerExist() {
    const partner = this.getPartner();
    return partner.value && !!partner.value.company;
  }

  private isJournalEntriesExist(): boolean {
    const { value = [] } = this.getJournalEntries();

    return (
      value.some((entry) => !!entry.id) ||
      !!this._infoUnit.scheduledPayments?.length ||
      !!this.scheduledPaymentsForUpdate?.length
    );
  }

  checkPartnerSelectStatus(): void {
    if (this.isPartnerDisabled) {
      this.partnerPanelState = true;
    }
  }

  setPartnerPanelState(category: string | null): void {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => {
      this.isPartnerDisabled = !category;
    }, 100);
  }

  isPartnerNameExistChange(isExist: boolean): void {
    this.isPartnerNameExist = isExist;
  }

  onSelectRefObject(refObject: RefObject): void {
    if (this.selectedRefObjectId && refObject && this.selectedRefObjectId !== refObject.id) {
      this.clearCostsValues();
    }
    this.selectedRefObjectId = refObject.id;
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);

    this.selectRefObject.emit(this.selectedRefObjectId);
    this.handleFormsChanges();
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
    this.checkDetailsPanelState();
  }

  onChangeCategory(category: Category): void {
    this.setPartnerPanelState(category?.name);
    if (
      this.infoUnitService.isCategoryTypeChanged(this.selectedCategoryName, category ? category.name : null)
    ) {
      this.partnerFieldsContainer.reset();
      this.selectedPartnerId = null;
    }
    this.selectedCategoryName = category ? category.name : null;
    this.handleFormsChanges();
    this.handleCategoryType(this.selectedCategoryName);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  handleCategoryType(categoryName: string): void {
    this.isContract = this.infoUnitService.isCategoryContract(categoryName);
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(categoryName);
    this.accountFormName = this.infoUnitService.isCategoryDirectionReversed(categoryName)
      ? 'gegenKonto'
      : 'konto';
    this.isApplicableForReverseCharge =
      this.infoUnitService.isCategoryApplicableForReverseCharge(categoryName);
  }

  shareInfoUnit(): void {
    this.infoUnitWasShared.emit();
    this.proceed(this.infoUnitStatusString.PAYMENT_APPROVED);
  }

  onChangeCost1(cost: CostCenter): void {
    this.cost1 = cost || null;
    this.changeRef.detectChanges();
  }

  onChangeCost2(cost: CostCenter): void {
    this.cost2 = cost || null;
    this.changeRef.detectChanges();
  }

  clearCostsValues(): void {
    this.cost1 = null;
    this.cost2 = null;
  }

  getTotalAmount(amount: number): void {
    this.totalAmount = amount;
  }

  onFocusOutPreRegistration(): void {
    if (this.preRegistrationProceedBtn) {
      this.preRegistrationProceedBtn.focus();
    }
  }

  onFocusOutDetailsRegistration(): void {
    if (this.detailsRegistrationProceedBtn) {
      this.detailsRegistrationProceedBtn.focus();
    }
  }

  isDebtor(category: string): boolean {
    return this.infoUnitService.isDebtor(category);
  }

  handleUserRights(refObjectId: number, category: string): void {
    this.infoUnitPermissionsService.setUserPermissions(refObjectId, category);
    this.hasAscertainmentRights = this.infoUnitPermissionsService.hasAscertainmentRights();
    this.hasValidateRights = this.infoUnitPermissionsService.hasValidateRights();
    this.hasApprovePaymentsRights = this.infoUnitPermissionsService.hasApprovePaymentsRights();
  }

  handleProcessingUsers(users: User[], infoUnit: InformationUnit): void {
    if (users && users.length && infoUnit && infoUnit.processingUserIds) {
      this.processingUsers = users.filter((item) => infoUnit.processingUserIds.includes(item.id));
    }
  }

  statusChanges(infoUnit: InformationUnit): void {
    if (infoUnit && InfoUnitStatusNumber[infoUnit.status] >= InfoUnitStatusNumber.ASCERTAINMENT_VALIDATED) {
      const { statusChanges } = infoUnit;
      this.statusChange300 = statusChanges.find(
        (item) => item.newStatus === InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
      );
      this.statusChange400 = statusChanges.find(
        (item) => item.newStatus === InfoUnitStatusString.SERVICE_VALIDATED,
      );
    } else {
      this.statusChange300 = null;
      this.statusChange400 = null;
    }
  }
}
