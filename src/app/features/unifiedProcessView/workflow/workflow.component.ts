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
  RefObject,
  ScheduledPayment,
  WorkflowStep,
} from '@app/core/models';
import { UntilDestroy } from '@ngneat/until-destroy';
import {
  FormService,
  InfoUnitPermissionsService,
  InfoUnitService,
  PartnerService,
  RefObjectService,
  UtilsService,
  WorkflowService,
} from '@app/core/services';
import { PreAscertainedFormComponent } from '@app/features/unifiedProcessView/pre-ascertained-form/pre-ascertained-form.component';
import { MatStepper } from '@angular/material/stepper';
import Debounce from 'debounce-decorator';
import { getInfoUnitIsUpdating } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, of } from 'rxjs';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import { PartnerFieldsContainer } from '@app/components/forms/partner-fields/partner-fields.container';
import { PartnersSelectContainer } from '@app/components/partners-select/partners-select.container';
import { DetailsRegistrationDatesComponent } from '@app/components/forms/details-registration-dates/details-registration-dates.component';
import { FormArray, FormGroup } from '@angular/forms';
import { PaymentInstanceFacadeService } from '@app/core/services/paymentInstance/payment-instance-facade.service';
import { PaymentInstanceService } from '@app/core/services/paymentInstance/payment-instance.service';

@UntilDestroy()
@Component({
  selector: 'do-workflow',
  templateUrl: './workflow.component.html',
  styleUrls: ['./workflow.component.scss'],
})
export class WorkflowComponent implements AfterViewInit, AfterViewChecked {
  private _infoUnit: InformationUnit;

  scheduledPaymentsForUpdate: ScheduledPayment[] = null;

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

  isUpdating$: Observable<boolean> = of(false);

  selectedPartner: Partner = null;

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

  isInScheduledPaymentMode = false;

  scheduledPaymentsApproveIds: number[] = [];

  hasAscertainmentRights = false;

  hasValidateRights = false;

  hasApprovePaymentsRights = false;

  isInfoUnitValidated: boolean;

  infoUnitStatusNumber = InfoUnitStatusNumber;

  _journalEntries: JournalEntry[];

  paymentInstanceRevokeValidationIds: number[];

  paymentInstanceForValidateIds: number[];

  @Input() set informationUnits(infoUnits: InformationUnit[]) {
    if (infoUnits.length > 1) {
      this.handleMultipleSelection();
    } else {
      [this._infoUnit] = infoUnits;
      this.manageFields(this._infoUnit);
      this.setStepAccordingStatus(this._infoUnit?.status);
      if (this.formGroup200) {
        this.formGroup200.patchValue(this._infoUnit);
      }
      this.setStatusCheckboxes(this._infoUnit?.status);
      this.storeLastFormData();
      // this.createForm200();
    }
  }

  get infoUnit(): InformationUnit {
    return this._infoUnit;
  }

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    this.isJournalEntries = !!journalEntries?.length;
    if (this.isJournalEntries) {
      this._journalEntries = journalEntries;
      this.formService.setAccountingData(journalEntries, this.formGroup200, this.UPV_SOURCE_TYPE);
    } else {
      // cleared form if we moved from selected infoUnit with journal entries
      this.createForm200();
    }
  }

  @Input() scheduledJournalEntries: any[];

  @Input() paymentsForApproveAndValidate: any[];

  @Input() accounts: Account[];

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Output() isChanged = new EventEmitter<boolean>();

  @Output() selectRefObject = new EventEmitter<number>();

  @ViewChild('stepper') stepper: MatStepper;

  @ViewChild('preAscertainedForm') preAscertainedForm: PreAscertainedFormComponent;

  @ViewChild('partnerSelect') partnerSelect: PartnersSelectContainer;

  @ViewChild('partnerFieldsContainer') partnerFieldsContainer: PartnerFieldsContainer;

  @ViewChild('detailsRegistrationDates') detailsRegistrationDates: DetailsRegistrationDatesComponent;

  @Output() infoUnitWasShared = new EventEmitter<void>();

  constructor(
    private workflowService: WorkflowService,
    private infoUnitService: InfoUnitService,
    private store: Store<State>,
    private changeRef: ChangeDetectorRef,
    private partnerService: PartnerService,
    private utils: UtilsService,
    private formService: FormService,
    private infoUnitPermissionsService: InfoUnitPermissionsService,
    private refObjectService: RefObjectService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private paymentInstanceService: PaymentInstanceService,
  ) {
    this.isUpdating$ = store.select(getInfoUnitIsUpdating);
  }

  ngAfterViewInit() {
    this.setStepAccordingStatus(this._infoUnit?.status);
  }

  ngAfterViewChecked() {
    this.changeRef.detectChanges();
  }

  manageFields(infoUnit: InformationUnit) {
    const { refObjectId, category, paymentAccountId, paymentAccountType, partnerId } = infoUnit || {};
    this.selectedRefObjectId = refObjectId;
    this.selectedCategoryName = category;
    this.paymentAccountObj = {
      type: paymentAccountType,
      id: paymentAccountId,
    };

    this.selectedPartner = { ...this.partnerService.getPartnerByID(partnerId) };
    this.selectedPartnerId = partnerId;
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(infoUnit.refObjectId);
    this.handleCategoryType(this.selectedCategoryName);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  handleCategoryType(categoryName: string): void {
    this.isDebtor = this.infoUnitService.isDebtor(this.selectedCategoryName);
    this.isContract = this.infoUnitService.isCategoryContract(categoryName);
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(categoryName);
    this.accountFormName = this.infoUnitService.isCategoryDirectionReversed(categoryName)
      ? 'gegenKonto'
      : 'konto';
    this.isApplicableForReverseCharge =
      this.infoUnitService.isCategoryApplicableForReverseCharge(categoryName);
  }

  onChangeRefObject(refObject: RefObject): void {
    this.selectedRefObjectId = refObject.id;
    this.selectRefObject.emit(this.selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  onChangeCategory(category: Category): void {
    if (
      this.infoUnitService.isCategoryTypeChanged(this.selectedCategoryName, category ? category.name : null)
    ) {
      this.selectedPartnerId = null;
    }
    this.selectedCategoryName = category?.name;
    this.handleCategoryType(this.selectedCategoryName);
    this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  proceedPreAscertainedStep(stepStatus?: InfoUnitStatusString): void {
    const preAscertainedFormData = this.preAscertainedForm.value;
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
        this.stepper.next();
      });
  }

  onSavePaymentInstances(stepStatus?: InfoUnitStatusString) {
    console.log('onSavePaymentInstances');
    const accountingDataAndScheduledPayments = this.getAccountingDataAndScheduledPayments();
    const journalEntries = this.getJournalEntries();
    console.log(journalEntries, 'journalEntries');
    const partner = this.selectedPartner;
    const status = this.getStatusFromCheckboxes(stepStatus);
    return this.infoUnitService
      .handleJournalEntries(
        {
          ...this.infoUnit,
          ...accountingDataAndScheduledPayments,
        },
        journalEntries,
        partner,
        status,
        true,
      )
      .then(() => {
        this.changeRef.detectChanges();
        // this.stepper.selected.completed = true;
        // this.stepper.next();
      });
  }

  async proceedPartnerStep(stepStatus?: InfoUnitStatusString): Promise<void> {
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
    const partnerId = newPartner ? newPartner.id : partner?.id;
    const status =
      InfoUnitStatusNumber[this.infoUnit.status] > InfoUnitStatusNumber[stepStatus]
        ? this.infoUnit.status
        : stepStatus;
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    this.infoUnitService.save({ ...this.infoUnit, partnerId, status }, true).subscribe(() => {
      this.changeRef.detectChanges();
      this.stepper.selected.completed = true;
      this.stepper.next();
    });
  }

  proceedAscertainedStep(stepStatus?: InfoUnitStatusString) {
    if (this.isInfoUnitValidated) {
      const accountingDataAndScheduledPayments = this.getAccountingDataAndScheduledPayments();
      const status = this.InfoUnitStatusString.ASCERTAINMENT_VALIDATED;
      this.infoUnitService.save(
        {
          ...this.infoUnit,
          ...accountingDataAndScheduledPayments,
          status,
        },
        true,
      );
    }
    this.stepper.next();
  }

  upadateInfoUnit(stepStatus: InfoUnitStatusString): void {
    const status =
      InfoUnitStatusNumber[this.infoUnit.status] > InfoUnitStatusNumber[stepStatus]
        ? this.infoUnit.status
        : stepStatus;

    const accountingDataAndScheduledPayments = this.getAccountingDataAndScheduledPayments();
    this.infoUnitService.save(
      {
        ...this.infoUnit,
        ...accountingDataAndScheduledPayments,
        status,
      },
      true,
    );
  }

  proceedApprovingStep() {
    this.paymentInstanceFacadeService.approvePaymentInstance(this.scheduledPaymentsApproveIds);
  }

  hideInfoUnit(): void {
    this.infoUnitWasShared.emit();
    this.infoUnitService.save({
      id: this.infoUnit?.id,
      hiddenOnUpv: true,
    });
  }

  getDataIfImportantDocumentCategory(): Partial<InformationUnit> {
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

  setPartner(partner: Partner): void {
    if (partner) {
      this.selectedPartner = { ...partner };
      this.selectedPartnerId = this.selectedPartner.id;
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

  private getAccountingDataAndScheduledPayments(): Partial<InformationUnit> {
    if (this.isImportantDocument) {
      return null;
    }
    const scheduledPayments = this.scheduledPaymentsForUpdate || this.infoUnit.scheduledPayments;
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
      regularPaymentInstanceId: this.infoUnit.accounting?.regularPaymentInstanceId,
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
      // scheduledPayments,
    };
  }

  formatDate(date: string): string {
    return this.utils.ensureDateIsInString(date);
  }

  onDeleteJournalEntry(entryId: number): void {
    this.paymentInstanceFacadeService.deletePymentInstanceJournalEntry(
      this.infoUnit?.accounting?.regularPaymentInstanceId,
      entryId,
      this.infoUnit.id,
    );
  }

  onDeleteScheduledPaymentInstance(pymentInstanceId: number[]) {
    this.paymentInstanceFacadeService.deletePaymentInstanceById(pymentInstanceId);
  }

  get formPositions(): FormArray {
    return this.formGroup200.get('positions') as FormArray;
  }

  private createForm200() {
    this.formGroup200 = this.formService.getBlankDetailsForm(this.UPV_SOURCE_TYPE);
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
      ),
      isFormChanged: this.formGroup200.touched,
    };
  }

  handlePaymentScheduleUpdate(scheduledPayments: ScheduledPayment[]): void {
    this.scheduledPaymentsForUpdate = scheduledPayments;
    this.proceedAscertainedStep();
  }

  selectPaymentsForApprove(scheduledPayments: ScheduledPayment[]) {
    this.scheduledPaymentsApproveIds = scheduledPayments.map((item) => item.id);
  }

  selectPaymentsForValidate(paymentInstance: any[]) {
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

  setStatusCheckboxes(status: InfoUnitStatusString) {
    this.isInfoUnitValidated = InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINMENT_VALIDATED;
  }

  getStatusFromCheckboxes(stepStatus: InfoUnitStatusString): InfoUnitStatusString {
    if (InfoUnitStatusNumber[this.infoUnit?.status] >= InfoUnitStatusNumber.SERVICE_VALIDATED) {
      return this.infoUnit?.status;
    }
    if (
      this.isInfoUnitValidated &&
      InfoUnitStatusNumber[this.infoUnit?.status] < InfoUnitStatusNumber.ASCERTAINMENT_VALIDATED
    ) {
      return InfoUnitStatusString.ASCERTAINMENT_VALIDATED;
    }
    return stepStatus;
  }

  async setStepAccordingStatus(status: InfoUnitStatusString) {
    if (!this.stepper) {
      return;
    }
    await Promise.resolve().then(() => this.stepper.reset());
    const steps = [...this.stepper.steps];
    if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER
    ) {
      this.stepper.selectedIndex = 1;
      steps[0].completed = true;
      steps[1].completed = true;
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED
    ) {
      this.stepper.selectedIndex = 2;
      steps[0].completed = true;
      steps[1].completed = true;
      steps[2].completed = true;
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED_PAYMENT_INSTANCES
    ) {
      this.stepper.selectedIndex = 2;
      steps[0].completed = true;
      steps[1].completed = true;
      steps[2].completed = true;
    } else if (InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED_PAYMENT_INSTANCES) {
      this.stepper.selectedIndex = 3;
      steps[0].completed = true;
      steps[1].completed = true;
      steps[2].completed = true;
      steps[3].completed = true;
    } else {
      this.stepper.selectedIndex = 0;
      steps[0].completed = true;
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

  handleMultipleSelection(): void {}

  onChangeForm(data: Partial<InformationUnit>): void {}

  onChangePartnerFields(): void {}
}
