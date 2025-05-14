import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  AfterViewChecked,
  OnChanges,
  SimpleChanges,
  OnInit,
} from '@angular/core';
import {
  Account,
  Categories,
  Category,
  CostCenter,
  InformationUnit,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  JournalEntry,
  JournalEntryAccounting,
  JournalEntrySourceType,
  Partner,
  PartnerType,
  PaymentAccountObj,
  PaymentInstance,
  RefObject,
  WorkflowStep,
  State,
  FinancialAsset,
  PaymentInstanceTypes,
} from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  FormService,
  InfoUnitPermissionsService,
  InfoUnitService,
  PartnerService,
  RefObjectService,
  UtilsService,
  ConfirmDialogService,
} from '@app/shared/services/local';
import { PreAscertainedFormComponent } from '@app/features/unified-process-view/pre-ascertained-form/pre-ascertained-form.component';
import Debounce from 'debounce-decorator';
import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { PartnerFieldsContainerComponent } from '@app/shared/components/forms/partner-fields/partner-fields.container';
import { PartnersSelectContainerComponent } from '@app/shared/components/partners-select/partners-select.container';
import { DetailsRegistrationDatesComponent } from '@app/shared/components/forms';
import { FormArray, FormGroup } from '@angular/forms';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { StepperComponent } from '@app/shared/components/stepper/stepper.component';
import { ActivatedRoute } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { isMyUserAdmin } from '@app/store/my-user';
import { ExtendBookingsComponent } from '@app/shared/components/extend-bookings/extend-bookings.component';
import { MatDialog } from '@angular/material/dialog';

@UntilDestroy()
@Component({
  selector: 'do-workflow',
  templateUrl: './workflow.component.html',
  styleUrls: ['./workflow.component.scss'],
})
export class WorkflowComponent implements AfterViewInit, AfterViewChecked, OnChanges, OnInit {
  private _infoUnit: InformationUnit;

  scheduledPaymentsForUpdate: PaymentInstance[] = null;

  selectedRefObjectId: number;

  selectedCategoryName: string;

  readonly InfoUnitStatusString = InfoUnitStatusString;

  readonly partnerType = PartnerType;

  readonly categories = Categories;

  readonly workflowStep = WorkflowStep;

  readonly UPV_SOURCE_TYPE = JournalEntrySourceType.UPV;

  isPartnerNameExist = false;

  paymentAccountObj: PaymentAccountObj;

  isImportantDocument: boolean;

  isUpdateDetailsRegistrationForm: boolean;

  isUpdating$: Observable<boolean> = of(false);

  selectedPartner: Partner = null;

  prefillPartner?: Partner = null;

  selectedPartnerId: number = null;

  isDebtor: boolean;

  isContract = false;

  isRefObjectTypePerson = false;

  accountingData: JournalEntryAccounting;

  accountFormName: 'gegenKonto' | 'konto' = 'konto';

  isApplicableForReverseCharge = false;

  isReverseChargeTaxGroupType: boolean;

  formGroup200: FormGroup;

  isJournalEntries = false;

  scheduledPaymentsApproveIds: number[] = [];

  hasAscertainmentRights = false;

  hasValidateRights = false;

  hasApprovePaymentsRights = false;

  isInfoUnitValidated: boolean;

  infoUnitStatusNumber = InfoUnitStatusNumber;

  paymentInstanceRevokeValidationIds: number[];

  paymentInstanceForValidateIds: number[];

  currentRouter: string[];

  urlStep: number;

  public financialAssets$: Observable<FinancialAsset[]> =
    this.financialAssetsFacadeService.getFinanceAssets();

  private isMyUserAdmin$ = this.store.select(isMyUserAdmin);

  @Input() set informationUnits(infoUnits: InformationUnit[]) {
    [this._infoUnit] = infoUnits;
    this.manageFields(this._infoUnit);
    this.setCompletedStepAccordingStatus(this._infoUnit?.status);
    this.setStatusCheckboxes(this._infoUnit?.status);
    this.storeLastFormData();
  }

  get infoUnit(): InformationUnit {
    return this._infoUnit;
  }

  get isDocumentAutgoingOrDebitContract(): boolean {
    return (
      this.infoUnit?.category === Categories.OUTGOING_INVOICE ||
      this.infoUnit?.category === Categories.REVENUE_CONTRACT
    );
  }

  @Input() journalEntries: JournalEntry[];

  @Input() scheduledJournalEntries: JournalEntry[];

  @Input() paymentsForApproveAndValidate: PaymentInstance[];

  @Input() accounts: Account[];

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Input() regularPaymentInstance: PaymentInstance[];

  // we need this input to know if selected info unit is last one in the list, so we can update 'page' info in url
  @Input() isLastInfoUnit = false;

  @Output() isChanged = new EventEmitter<boolean>();

  @Output() selectRefObject = new EventEmitter<number>();

  @Output() postApprovePaginate = new EventEmitter<boolean>(false);

  @ViewChild('stepper') stepper: StepperComponent;

  @ViewChild('preAscertainedForm') preAscertainedForm: PreAscertainedFormComponent;

  @ViewChild('partnerSelect') partnerSelect: PartnersSelectContainerComponent;

  @ViewChild('partnerFieldsContainer') partnerFieldsContainer: PartnerFieldsContainerComponent;

  @ViewChild('detailsRegistrationDates') detailsRegistrationDates: DetailsRegistrationDatesComponent;

  @Output() infoUnitWasShared = new EventEmitter<void>();

  constructor(
    private infoUnitService: InfoUnitService,
    private store: Store<State>,
    private changeRef: ChangeDetectorRef,
    private partnerService: PartnerService,
    private utils: UtilsService,
    private formService: FormService,
    private infoUnitPermissionsService: InfoUnitPermissionsService,
    private refObjectService: RefObjectService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private confirmDialogService: ConfirmDialogService,
    private route: ActivatedRoute,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
  ) {
    this.isUpdating$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
    this.currentRouter = [routesList.unifiedProcessView];
  }

  public ngOnInit() {
    this.handleAdminRolesRights();
    this.setStepFromRoute();
  }

  private handleAdminRolesRights(): void {
    this.isMyUserAdmin$.pipe(untilDestroyed(this)).subscribe((isAdmin) => {
      if (isAdmin) {
        this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
        this.setCompletedStepAccordingStatus(this._infoUnit?.status);
        this.cdr.detectChanges();
      }
    });
  }

  public ngAfterViewInit(): void {
    this.setCompletedStepAccordingStatus(this._infoUnit?.status);
  }

  public ngAfterViewChecked(): void {
    this.changeRef.detectChanges();
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (this.stepper) {
      this.stepper.canChangeStep = true;
    }
    const { scheduledJournalEntries, journalEntries } = changes;
    if (
      (scheduledJournalEntries?.currentValue?.length ||
        journalEntries?.currentValue?.length ||
        this.journalEntries) &&
      this.formGroup200
    ) {
      this.updateDetailsRegistrationForm(journalEntries?.currentValue || this.journalEntries);
    } else {
      this.createForm200();
    }
  }

  public manageFields(infoUnit: InformationUnit): void {
    const { refObjectId, category, paymentAccountId, paymentAccountType, partnerId } = infoUnit || {};
    this.selectedRefObjectId = refObjectId;
    this.selectedCategoryName = category;
    this.paymentAccountObj = {
      type: paymentAccountType,
      id: paymentAccountId,
    };
    this.selectedPartner = {
      ...this.setPartnerPrefilled(partnerId),
    };
    this.selectedPartnerId = partnerId;
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(infoUnit.refObjectId);
    this.handleCategoryType(this.selectedCategoryName);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  public handleCategoryType(categoryName: string): void {
    this.isDebtor = this.infoUnitService.isDebtor(this.selectedCategoryName);
    this.isContract = this.infoUnitService.isCategoryContract(categoryName);
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(categoryName);
    this.accountFormName = this.infoUnitService.isCategoryDirectionReversed(categoryName)
      ? 'gegenKonto'
      : 'konto';
    this.isApplicableForReverseCharge =
      this.infoUnitService.isCategoryApplicableForReverseCharge(categoryName);
  }

  public onChangeRefObject(refObject: RefObject): void {
    this.selectedRefObjectId = refObject.id;
    this.selectRefObject.emit(this.selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
    this.handleFinancialAssets(this.selectedRefObjectId);
  }

  public onChangeCategory(category: Category): void {
    if (
      this.infoUnitService.isCategoryTypeChanged(this.selectedCategoryName, category ? category.name : null)
    ) {
      this.selectedPartnerId = null;
    }
    this.selectedCategoryName = category?.name;
    this.handleCategoryType(this.selectedCategoryName);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  public proceedPreAscertainedStep(stepStatus?: InfoUnitStatusString): void {
    this.stepper.canChangeStep = true;
    this.preAscertainedForm.formGroup.markAsPristine();
    const preAscertainedFormData = { ...this.preAscertainedForm.value, id: this.infoUnit.id };
    const dataIfImportantDocumentCategory = this.getDataIfImportantDocumentCategory();
    const status =
      InfoUnitStatusNumber[this.infoUnit.status] > InfoUnitStatusNumber[stepStatus]
        ? this.infoUnit.status
        : stepStatus;
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    this.infoUnitService
      .save(
        {
          ...this.infoUnit,
          ...preAscertainedFormData,
          ...dataIfImportantDocumentCategory,
          status,
          partnerId: this.selectedPartnerId,
        },
        true,
      )
      .subscribe(() => {
        this.changeRef.detectChanges();
        this.stepper.selected.completed = true;
        this.stepper.changeUrl(this.urlStep + 1);
        this.stepper.canChangeStep = true;
      });
  }

  public onSavePaymentInstances(stepStatus?: InfoUnitStatusString) {
    this.stepper.canChangeStep = true;
    this.formGroup200.markAsPristine();
    this.formGroup200.markAsUntouched();
    const accountingData = this.getAccountingData();
    const journalEntries = this.getJournalEntries(this.formGroup200);
    const partner = this.selectedPartner;
    const status = this.getStatusFromCheckboxes(stepStatus);

    this.infoUnitService.handleJournalEntries(
      {
        ...this.infoUnit,
        ...accountingData,
      },
      journalEntries,
      partner,
      status,
      false,
      false,
      true,
    );
  }

  updateScheduledPaymentInstances(formGroup: FormGroup, stepStatus?: InfoUnitStatusString): void {
    this.stepper.canChangeStep = true;
    this.formGroup200.markAsPristine();
    this.formGroup200.markAsUntouched();
    const accountingData = this.getAccountingData();
    const journalEntries = this.getJournalEntries(formGroup);
    const partner = this.selectedPartner;
    const status = this.getStatusFromCheckboxes(stepStatus);

    journalEntries.value.forEach((item) => (item.isRecurring = true));
    this.infoUnitService.handleJournalEntries(
      {
        ...this.infoUnit,
        ...accountingData,
      },
      journalEntries,
      partner,
      status,
      true,
    );
  }

  public async proceedPartnerStep(stepStatus?: InfoUnitStatusString): Promise<void> {
    this.stepper.canChangeStep = true;
    this.partnerFieldsContainer.formGroup.markAsPristine();
    const { partner, isFormChanged } = this.getPartnerData();
    let newPartner;
    if (partner?.company && !partner?.id) {
      const type = this.isDebtor ? PartnerType.debtor : PartnerType.creditor;
      newPartner = await this.partnerService.createPartnerOnInfoUnitSaving(partner, type);
    }
    if (partner?.id && isFormChanged) {
      newPartner = await this.partnerService.updatePartnerOnInfoUnitSaving(partner);
    }
    if (newPartner?.error) {
      return;
    }

    if (newPartner?.id) {
      this.setPartner(newPartner);
      this.selectedPartnerId = newPartner.id;
    }

    const partnerId = newPartner ? newPartner.id : partner?.id;
    const status =
      InfoUnitStatusNumber[this.infoUnit.status] > InfoUnitStatusNumber[stepStatus]
        ? this.infoUnit.status
        : stepStatus;
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    this.infoUnitService.save({ ...this.infoUnit, partnerId, status }, true).subscribe(() => {
      this.changeRef.detectChanges();
      this.stepper.selected.completed = true;
      this.stepper.changeUrl(this.urlStep + 1);
    });
  }

  public proceedAscertainedStep(): void {
    this.formGroup200.markAsPristine();
    this.formGroup200.markAsUntouched();
    this.detailsRegistrationDates.formGroup.markAsPristine();
    if (this.isInfoUnitValidated) {
      const accountingData = this.getAccountingData();
      const status = this.InfoUnitStatusString.ASCERTAINMENT_VALIDATED;
      this.infoUnitService.save(
        {
          ...this.infoUnit,
          ...accountingData,
          status,
        },
        true,
      );
    }
    this.stepper.changeUrl(this.urlStep + 1);
  }

  public upadateInfoUnit(stepStatus: InfoUnitStatusString): void {
    this.stepper.canChangeStep = true;
    this.detailsRegistrationDates.formGroup.markAsPristine();
    const status =
      InfoUnitStatusNumber[this.infoUnit.status] > InfoUnitStatusNumber[stepStatus]
        ? this.infoUnit.status
        : stepStatus;

    const accountingData = this.getAccountingData();
    this.infoUnitService.save(
      {
        ...this.infoUnit,
        ...accountingData,
        status,
      },
      true,
    );
  }

  public proceedApprovingStep(): void {
    this.paymentInstanceFacadeService.approvePaymentInstance(
      this.scheduledPaymentsApproveIds,
      this.isLastInfoUnit,
    );
    this.postApprovePaginate.emit(true);
  }

  public hideInfoUnit(): void {
    this.infoUnitWasShared.emit();
  }

  private getDataIfImportantDocumentCategory(): Partial<InformationUnit> {
    let data = {};
    if (this.isImportantDocument) {
      data = {
        relevantForTaxes: null,
        paid: null,
        paymentAccountId: null,
        paymentAccountType: null,
        subCategory: null,
      };
    }
    return data;
  }

  @Debounce(5)
  private storeLastFormData() {
    this.preAscertainedForm?.resetChangeDetection();
    this.detailsRegistrationDates?.resetChangeDetection();
  }

  setPartner(partner: number | Partner): void {
    if (partner) {
      this.selectedPartnerId = typeof partner === 'object' ? partner.id : partner;
      this.selectedPartner = {
        ...this.partnerService.getPartnerByID(this.selectedPartnerId),
      };
    } else {
      this.selectedPartner = null;
      this.selectedPartnerId = null;
    }
    this.changeRef.detectChanges();
  }

  private getPartnerData(): { partner: Partial<Partner>; isFormChanged: boolean } {
    return {
      partner: this.partnerFieldsContainer.value,
      isFormChanged: this.partnerFieldsContainer.isChanged,
    };
  }

  isPartnerNameExistChange(isExist: boolean): void {
    this.isPartnerNameExist = isExist;
  }

  onChangeAccountingDate(value: { accounting: JournalEntryAccounting; formStatus: boolean }): void {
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
  }

  private getAccountingData(): Partial<InformationUnit> {
    if (this.isImportantDocument) {
      return null;
    }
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
      notes,
      contract,
      accounting,
      invoiceNumber,
    };
  }

  formatDate(date: string): string {
    return this.utils.ensureDateIsInString(date);
  }

  onDeleteJournalEntry(entryId: number): void {
    this.paymentInstanceFacadeService
      .getPaymentInstanceWithJournalEntryId(entryId)
      .pipe(untilDestroyed(this))
      .subscribe((paymentInstance) => {
        this.paymentInstanceFacadeService.deletePymentInstanceJournalEntry(
          paymentInstance.id,
          entryId,
          this.infoUnit.id,
        );
      });
  }

  onDeleteScheduledPaymentInstance(pymentInstanceId: number[]) {
    const deleteAll = this.scheduledJournalEntries.length === pymentInstanceId.length;
    this.paymentInstanceFacadeService.deletePaymentInstanceById(
      pymentInstanceId,
      this.infoUnit.id,
      deleteAll,
    );
  }

  get formPositions(): FormArray {
    return this.formGroup200.get('positions') as FormArray;
  }

  private createForm200() {
    const { status, lineItems, category } = this.infoUnit;
    const isFilledFromOCR = !!(
      InfoUnitStatusNumber[status] <= InfoUnitStatusNumber.ASCERTAINED && lineItems?.length
    );
    this.formGroup200 = isFilledFromOCR
      ? this.formService.getPrePopulatedDetailsForm(lineItems, category)
      : this.formService.getBlankDetailsForm(this.UPV_SOURCE_TYPE);
    if (this.selectedPartner?.preferredBookingAccountId) {
      this.formPositions.controls.forEach((control) => {
        // set partner's default account when it doesn't exist from informationUnit
        if (!control?.value[this.accountFormName]) {
          control.get(this.accountFormName).setValue(this.selectedPartner?.preferredBookingAccountId);
        }
      });
    }
    this.formGroup200.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.changeForm(this.formGroup200.dirty);
    });
  }

  getJournalEntries(formGroup: FormGroup): { value: JournalEntry[]; isFormChanged: boolean } {
    const accountingData = {
      ...this.detailsRegistrationDates?.value,
      accounting: this.detailsRegistrationDates?.value.accounting,
    };

    if (!formGroup.invalid) {
      return this.getJournalEntriesFormData({
        ...formGroup.value,
        ...accountingData,
      });
    }
    // creating blank journalEntry to store nothing if a partner not selected
    return this.getJournalEntriesFormData({
      ...this.formService.getBlankDetailsForm(this.UPV_SOURCE_TYPE).value,
      ...accountingData,
    });
  }

  private getJournalEntriesFormData(formGroup) {
    const partner = this.partnerFieldsContainer?.value || {
      ...this.partnerService.getPartnerByID(this.selectedPartnerId),
    };

    return {
      value: this.formService.getAccountingData(
        formGroup,
        this.UPV_SOURCE_TYPE,
        this.infoUnit.refObjectId,
        partner,
        this.accountFormName !== 'konto',
        this.selectedCategoryName,
        true,
      ),
      isFormChanged: this.formGroup200.touched,
    };
  }

  selectPaymentsForApprove(scheduledPayments: PaymentInstance[]) {
    this.scheduledPaymentsApproveIds = scheduledPayments.map((item) => item.id);
  }

  selectPaymentsForValidate(paymentInstance: PaymentInstance[]) {
    this.paymentInstanceRevokeValidationIds = paymentInstance
      .filter((payment) => payment.validatedDate)
      .map((payment) => payment.id);
    this.paymentInstanceForValidateIds = paymentInstance
      .filter((payment) => !payment.validatedDate)
      .map((payment) => payment.id);
  }

  handleUserRights(refObjectId: number, category: string): void {
    this.infoUnitPermissionsService.setUserPermissions(refObjectId, category);
    this.hasAscertainmentRights = this.infoUnitPermissionsService.hasAscertainmentRights();
    this.hasValidateRights = this.infoUnitPermissionsService.hasValidateRights();
    this.hasApprovePaymentsRights = this.infoUnitPermissionsService.hasApprovePaymentsRights();
  }

  handleFinancialAssets(refObjectId: number): void {
    this.financialAssetsFacadeService.fetchFinancialAssets(refObjectId);
  }

  setStatusCheckboxes(status: InfoUnitStatusString) {
    this.isInfoUnitValidated = InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINMENT_VALIDATED;
  }

  getStatusFromCheckboxes(stepStatus: InfoUnitStatusString): InfoUnitStatusString {
    return stepStatus;
  }

  public setStepFromRoute() {
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      this.urlStep = +params.step;
    });
  }

  async setCompletedStepAccordingStatus(status: InfoUnitStatusString) {
    if (!this.stepper) {
      return;
    }
    await Promise.resolve().then(() => this.stepper.reset());
    const steps = [...this.stepper.steps];
    const shouldComplete = (stepIndex) => steps[stepIndex] && !steps[stepIndex].completed;

    if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER
    ) {
      for (let i = 0; i < 2; i += 1) {
        if (shouldComplete(i)) {
          steps[i].completed = true;
        }
      }
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED
    ) {
      for (let i = 0; i < 3; i += 1) {
        if (shouldComplete(i)) {
          steps[i].completed = true;
        }
      }
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED_PAYMENT_INSTANCES
    ) {
      for (let i = 0; i < 3; i += 1) {
        if (shouldComplete(i)) {
          steps[i].completed = true;
        }
      }
    } else if (InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED_PAYMENT_INSTANCES) {
      for (let i = 0; i < 4; i += 1) {
        if (shouldComplete(i)) {
          steps[i].completed = true;
        }
      }
    } else if (shouldComplete(0)) {
      steps[0].completed = true;
    }

    const lastCompletedStep = steps
      .slice()
      .reverse()
      .find((item) => item.completed);
    const indexOfLastCompletedStep = steps.indexOf(lastCompletedStep);
    if (this.urlStep - 1 > indexOfLastCompletedStep) {
      this.stepper.selectedIndex = indexOfLastCompletedStep;
      this.stepper.changeUrl(indexOfLastCompletedStep + 1);
    } else {
      this.stepper.selectedIndex = this.urlStep - 1;
    }
  }

  validatePayments(): void {
    if (this.paymentInstanceRevokeValidationIds?.length) {
      this.paymentInstanceFacadeService.revokeValidatePaymentInstance(
        this.paymentInstanceRevokeValidationIds,
      );
      this.paymentInstanceRevokeValidationIds = [];
    }
    if (this.paymentInstanceForValidateIds?.length) {
      this.paymentInstanceFacadeService.validatePaymentInstance(this.paymentInstanceForValidateIds);
      this.paymentInstanceForValidateIds = [];
    }
  }

  private updateDetailsRegistrationForm(journalEntries): void {
    this.formService.setAccountingData(journalEntries, this.formGroup200, this.UPV_SOURCE_TYPE);
  }

  public changeForm(dirty: boolean) {
    this.isChanged.next(dirty);
    if (dirty) {
      this.stepper.canChangeStep = false;
    }
  }

  public onBackButton() {
    if (!this.stepper.canChangeStep) {
      this.confirmDialogService
        .open('views.dialogues.confirmUnsavedInfoUnitChange')
        .pipe(untilDestroyed(this))
        .subscribe((result) => {
          if (result) {
            this.stepBack();
          }
        });
    } else {
      this.stepBack();
    }
  }

  private stepBack() {
    this.stepper.canChangeStep = true;
    this.stepper.previousStep(this.urlStep);
  }

  openBookingExtendDialog() {
    return this.dialog.open(ExtendBookingsComponent, {
      width: '800px',
      minHeight: '624px',
      panelClass: ['session-modal'],
      data: {
        payments: this.paymentsForApproveAndValidate.filter(
          (payment) => payment.type === PaymentInstanceTypes.SCHEDULED,
        ),
        infoUnit: this.infoUnit,
        accounts: this.accounts,
      },
    });
  }

  hasPaymentsScheduled(): boolean {
    return this.paymentsForApproveAndValidate.some(
      (payment) => payment.type === PaymentInstanceTypes.SCHEDULED,
    );
  }

  countIbans(formGroup: FormGroup | undefined) {
    return formGroup.controls.bankConnections?.value?.length > 1;
  }

  getIsPrefilled(): boolean {
    return (
      InfoUnitStatusNumber[this.infoUnit.status] <= InfoUnitStatusNumber.ASCERTAINED &&
      this.infoUnit.lineItems.length > 0
    );
  }

  setPartnerPrefilled(partnerId: number): Partner {
    if (partnerId === null || partnerId === undefined) {
      return this.infoUnit.partnerPrefill;
    }
    return this.partnerService.getPartnerByID(partnerId);
  }
}
