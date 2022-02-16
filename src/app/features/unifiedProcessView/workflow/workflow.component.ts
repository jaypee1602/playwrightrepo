import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import {
  Account,
  Categories,
  Category,
  CostCenter,
  InformationUnit,
  InfoUnitStatus,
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
  InfoUnitService,
  PartnerService,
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

@UntilDestroy()
@Component({
  selector: 'do-workflow',
  templateUrl: './workflow.component.html',
  styleUrls: ['./workflow.component.scss'],
})
export class WorkflowComponent implements AfterViewInit {
  private _infoUnit: InformationUnit;

  private scheduledPaymentsForUpdate: Partial<ScheduledPayment>[] = null;

  selectedRefObjectId: number;

  selectedCategoryName: string;

  readonly infoUnitStatus = InfoUnitStatus;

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

  accountingData: JournalEntryAccounting;

  accountFormName: 'gegenKonto' | 'konto' = 'konto';

  isApplicableForReverseCharge = false;

  isReverseChargeTaxGroupType: boolean;

  formGroup200: FormGroup;

  isJournalEntries = false;

  scheduledTotalAmount: number | null = null;

  isInScheduledPaymentMode = false;

  @Input() set informationUnits(infoUnits: InformationUnit[]) {
    if (infoUnits.length > 1) {
      this.handleMultipleSelection();
    } else {
      [this._infoUnit] = infoUnits;
      // this.workflowService.setInitInfoUnit(this._infoUnit);
      // console.log('this._infoUnit?.status', this._infoUnit?.status);
      // if (this._infoUnit?.status >= 100) {
      //   console.log('1');
      //   // this.stepper.selectedIndex = 1;
      //   setTimeout(() => {
      //     this.stepper.selectedIndex = 1;
      //   }, 0);
      // } else if (this._infoUnit?.status >= 150) {
      //   // this.stepper.selectedIndex = 2;
      //   setTimeout(() => {
      //     this.stepper.selectedIndex = 2;
      //   }, 0);
      //   console.log('2');
      // } else {
      //   // this.stepper.selectedIndex = 0;
      //   setTimeout(() => {
      //     this.stepper.selectedIndex = 0;
      //   }, 0);
      //   console.log('0');
      // }
      this.manageFields(this._infoUnit);
      if (this.formGroup200) {
        this.formGroup200.patchValue(this._infoUnit);
      }
      this.storeLastFormData();
    }
  }

  get infoUnit(): InformationUnit {
    return this._infoUnit;
  }

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    this.isJournalEntries = !!journalEntries?.length;
    if (this.isJournalEntries) {
      this.formService.setAccountingData(journalEntries, this.formGroup200, this.UPV_SOURCE_TYPE);
    } else {
      // cleared form if we moved from selected infoUnit with journal entries
      this.createForm200();
    }
  }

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
  ) {
    this.isUpdating$ = store.select(getInfoUnitIsUpdating);
    setTimeout(() => {
      this.stepper.selectedIndex = 2;
    });
  }

  ngAfterViewInit() {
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
    // if (partnerId && partnerId === this.selectedPartnerId) {
    //   this.selectedPartner = { ...this.partnerService.getPartnerByID(partnerId) };
    // }
    // this.selectedPartnerId = partnerId;

    this.selectedPartner = { ...this.partnerService.getPartnerByID(partnerId) };
    this.selectedPartnerId = partnerId;
    this.handleCategoryType(this.selectedCategoryName);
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
    // this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  onChangeCategory(category: Category): void {
    if (
      this.infoUnitService.isCategoryTypeChanged(this.selectedCategoryName, category ? category.name : null)
    ) {
      this.selectedPartnerId = null;
    }
    this.selectedCategoryName = category?.name;
    this.handleCategoryType(this.selectedCategoryName);
    // this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  proceedPreAscertainedStep(stepStatus?: InfoUnitStatus): void {
    const { id } = this.infoUnit;
    const preAscertainedFormData = this.preAscertainedForm.value;
    const dataIfImportantDocumentCategory = this.getDataIfImportantDocumentCategory();
    const status = Math.max(this.infoUnit.status, stepStatus);
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    this.infoUnitService
      .save(
        {
          ...preAscertainedFormData,
          ...dataIfImportantDocumentCategory,
          id,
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

  async proceedPartnerStep(stepStatus?: InfoUnitStatus): Promise<void> {
    const { partner, isFormChanged } = this.getPartnerData();
    let newPartner;
    if (partner?.company && !partner?.id) {
      const type = this.isDebtor ? PartnerType.debtor : PartnerType.creditor;
      newPartner = await this.partnerService.createPartnerOnInfoUnitSaving(partner, type);
    }
    if (partner?.id && isFormChanged) {
      newPartner = await this.partnerService.updatePartnerOnInfoUnitSaving(partner);
    }
    const status = Math.max(this.infoUnit.status, stepStatus);
    const partnerId = newPartner ? newPartner.id : partner?.id;
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    this.infoUnitService.save({ ...this.infoUnit, partnerId, status }, true).subscribe(() => {
      this.changeRef.detectChanges();
      this.stepper.selected.completed = true;
      this.stepper.next();
    });
  }

  proceedAscertainedStep(stepStatus?: InfoUnitStatus) {
    const formValues = this.getFormValues();
    const journalEntries = this.getJournalEntries();

    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    // this.infoUnitService.save({ id, ...formValues }, true).subscribe(() => {
    //   this.stepper.selected.completed = true;
    //   this.stepper.next();
    // });
    const partner = this.selectedPartner;
    const status = Math.max(this.infoUnit.status, stepStatus);
    // return this.infoUnitService.saveInfoUnit(
    //   id ? { ...formValues, id } : formValues,
    //   journalEntries,
    //   partner,
    //   this.isPartnerNameExist,
    //   status,
    //   { notify: true },
    // );
    return this.infoUnitService.handleJournalEntries(
      { ...this.infoUnit, ...formValues },
      journalEntries,
      partner,
      status,
      true,
    );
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
    // this.handleFormsChanges();
    // this.changeRef.detectChanges();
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

  onChangeAccountingDate(value: { accounting: JournalEntryAccounting }): void {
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
    // this.handleFormsChanges();
  }

  private getFormValues(): Partial<InformationUnit> {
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
    this.infoUnitService.deleteJournalEntries([entryId]);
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
    const partner = this.partnerFieldsContainer?.value || this.selectedPartner;
    return {
      value: this.formService.getAccountingData(
        formGroup,
        this.UPV_SOURCE_TYPE,
        this._infoUnit.refObjectId,
        partner,
        this.accountFormName !== 'konto',
        this.selectedCategoryName,
      ),
      isFormChanged: this.formGroup200.touched,
    };
  }

  handlePaymentScheduleUpdate(scheduledPayments: Partial<ScheduledPayment>[]): void {
    this.scheduledPaymentsForUpdate = scheduledPayments;
  }

  getScheduledTotalAmount(amount: number): void {
    this.scheduledTotalAmount = amount;
  }

  handleMultipleSelection(): void {}

  @Debounce(10)
  onChangeForm(data: Partial<InformationUnit>): void {
    // console.log('data', data);
  }

  onChangePartnerFields(): void {}
}
