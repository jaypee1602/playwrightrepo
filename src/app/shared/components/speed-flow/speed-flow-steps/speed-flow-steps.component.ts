import {
  Component,
  EventEmitter,
  Inject,
  inject,
  OnInit,
  signal,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatStep, MatStepper, MatStepperModule } from '@angular/material/stepper';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { InfoUnitFilePreviewModule } from '@app/shared/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Categories, InformationUnit, Partner, PartnerType, RefObject } from '@app/shared/models';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { PageType, PaymentInstanceGraphql } from '@app/shared/grapql/graphql-types';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import {
  AssetCategoryEnum,
  FinancialAsset,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { MatOption } from '@angular/material/autocomplete';
import { MatSelect } from '@angular/material/select';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { InfoUnitService, LanguageService, UtilsService } from '@app/shared/services/local';
import { NumberFormatterDirective } from '@app/shared/directives/input-transformation/number-formatter.directive';
import { MatDatepicker, MatDatepickerInput, MatDatepickerToggle } from '@angular/material/datepicker';
import { FinancialAssetsSelectModule } from '@app/shared/components/financial-assets-select/financial-assets-select.module';
import { MatIcon } from '@angular/material/icon';

import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { DocumentGraphqlService, PaymentInstanceGraphqlService } from '@app/shared/services/graphql';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { MutationResult } from 'apollo-angular/types';
import { SpeedFlowComponent } from '@app/shared/components/speed-flow/speed-flow.component';
import { CreatePartnerFormComponent } from '@app/shared/components/forms/create-partner-form/create-partner-form.component';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DATE_FORMATS } from '@app/shared/constants';
import { Iso8601DatePipe } from '@app/shared/pipes/iso8601-date.pipe';
import { ActivatedRoute, Router } from '@angular/router';
import { UploadDialogComponent } from '@app/shared/components/file-upload/upload-dialog/upload-dialog.component';
import { ToastNotificationsService } from '@teal-ui';
import { map } from 'rxjs/operators';
import { InfoUnitFacadeService } from '@app/shared/services/facade';

enum STEPS {
  UNIT,
  PARTNER,
  PAYMENT,
  PAID,
  REVIEW,
}
@UntilDestroy()
@Component({
  selector: 'do-speed-flow-steps',
  templateUrl: './speed-flow-steps.component.html',
  styleUrls: ['./speed-flow-steps.component.scss'],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false },
    },
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
    Iso8601DatePipe,
  ],
  imports: [
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    InfoUnitFilePreviewModule,
    TranslateModule,
    RefObjectSelectModule,
    NgIf,
    MatOption,
    MatSelect,
    NgForOf,
    PartnersSelectModule,
    NumberFormatterDirective,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    FinancialAssetsSelectModule,
    MatIcon,
    PipesModule,
    NgClass,
  ],
})
export class SpeedFlowStepsComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);

  selectedUnit: RefObject;

  formGroup: FormGroup = this._formBuilder.group({
    refObjectId: ['', Validators.required],
    financialAsset: [null],
    partnerId: ['', Validators.required],
    grossAmount: ['', Validators.required],
    dueDate: ['', Validators.required],
  });

  financialAssets = signal<FinancialAsset[]>([]);

  currentLocale = signal<string>('de-DE');

  secondFormGroup: FormGroup = this._formBuilder.group({ secondCtrl: ['', Validators.required] });

  isDebtor: boolean;

  selectedPartner: Partner;

  selectedIndex: number;

  paymentInstance: PaymentInstanceGraphql;

  selectedPartnerId: number | number[];

  protected readonly partnerType = PartnerType;

  protected readonly assetCategoryEnum = AssetCategoryEnum;

  isLastInfoUnit: boolean;

  @ViewChild('stepper') stepper: MatStepper;

  @ViewChild('step1') step1: MatStep;

  @ViewChild('step2') step2: MatStep;

  @ViewChild('step3') step3: MatStep;

  @ViewChild('step4') step4: MatStep;

  @ViewChild('step5') step5: MatStep;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: {
      selectedUnit: InformationUnit;
    },
    private financialAssetsGraphqlService: FinancialAssetsGraphqlService,
    private infoUnitService: InfoUnitService,
    private languageService: LanguageService,
    private documentGraphqlService: DocumentGraphqlService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
    private utilsService: UtilsService,
    public dialogRef: MatDialogRef<SpeedFlowComponent>,
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private router: Router,
    private translate: TranslateService,
    private dialogService: MatDialog,
    private toastNotificationsService: ToastNotificationsService,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {
    this.setActiveStep();
  }

  ngOnInit(): void {
    this.selectedPartnerId = this.data?.selectedUnit?.partnerId;
    this.currentLocale.set(this.languageService.getCurrentLocale());
    const unitId = this.data?.selectedUnit.refObjectId;
    this.setValues(unitId);
    this.getPaymentInstance();
    this.getFinancialAssets(unitId);
    this.countInfoUnits();
  }

  setValues(unitId: number) {
    this.formGroup.get('refObjectId').setValue(unitId);
    this.formGroup.get('financialAsset').setValue(this.data?.selectedUnit?.financialAssetId?.toString());
    this.isDebtor = this.infoUnitService.isDebtor(this.data.selectedUnit?.category);
  }

  setActiveStep(): void {
    if (this.data.selectedUnit?.refObjectId) {
      this.selectedIndex = STEPS.PARTNER;
    }
    if (this.data.selectedUnit?.partnerId) {
      this.selectedIndex = STEPS.PAYMENT;
    }
  }

  selectRefObject(unit: RefObject) {
    this.selectedUnit = unit;
    if (unit.id !== this.data.selectedUnit?.refObjectId) {
      this.formGroup.get('financialAsset').setValue(null);
    }
    this.getFinancialAssets(unit.id);
  }

  private getFinancialAssets(unitId: number) {
    this.financialAssetsGraphqlService
      .getFinancialAssetsDropDown({
        unitId,
        archived: false,
        pageContext: {
          cursor: null,
          pageType: PageType.Next,
          pageSize: 1000,
        },
      })
      .subscribe((res) => {
        this.financialAssets.update(() => res?.edges.map((edge) => edge.node));
      });
  }

  setPartner($event: Partner) {
    this.selectedPartner = $event;
    this.formGroup.get('partnerId').setValue(this.selectedPartner?.id);
    this.formGroup.get('partnerId').markAsDirty();
  }

  updateUnitInfo(step: MatStep, paid = this.data.selectedUnit.paid) {
    const id = this.data.selectedUnit.id.toString();
    const unitId = this.formGroup.get('refObjectId').value.toString();
    const partnerId = this.formGroup.get('partnerId').value
      ? this.formGroup.get('partnerId').value.toString()
      : undefined;
    const dueDate = this.formGroup.get('dueDate').value
      ? this.utilsService.ensureDateIsInString(this.formGroup.get('dueDate').value)
      : undefined;
    const amount = this.languageService.cleanUpCurrencyValue(this.formGroup.get('grossAmount')?.value);
    const financialAsset = this.formGroup.get('financialAsset').value;

    if (this.stepper.selectedIndex !== STEPS.PAYMENT) {
      this.updateDocument(step, id, unitId, partnerId, paid, financialAsset);
    } else if (this.paymentInstance) {
      this.updatePaymentInstance(step, dueDate, amount);
    } else {
      this.createPaymentInstance(step, id, unitId, dueDate, amount);
    }
  }

  updatePaymentInstance(step: MatStep, dueDate: string, amount: number): void {
    this.paymentInstanceGraphqlService
      .updatePaymentInstance({
        id: this.paymentInstance?.id.toString(),
        credit: false,
        amount,
        dueDate,
      })
      .subscribe(() => {
        this.infoUnitFacadeService.loadInfoUnitById(this.data.selectedUnit.id);
        step.completed = true;
        this.stepper.next();
        // if it is paid jump 1 more step
        if (this.data.selectedUnit?.paid) {
          this.stepper.next();
        }
      });
  }

  createPaymentInstance(step: MatStep, id: string, unitId: string, dueDate: string, amount: number): void {
    this.paymentInstanceGraphqlService
      .createPaymentInstance({
        documentId: id,
        unitId,
        credit: false,
        amount,
        dueDate,
      })
      .subscribe((res: MutationResult<{ createPaymentInstance: PaymentInstanceGraphql }>) => {
        this.infoUnitFacadeService.loadInfoUnitById(this.data.selectedUnit.id);
        this.paymentInstance = res.data?.createPaymentInstance;

        step.completed = true;
        this.stepper.next();
        // if it is paid jump 1 more step
        if (this.data.selectedUnit?.paid) {
          this.stepper.next();
        }
      });
  }

  updateDocument(
    step: MatStep,
    id: string,
    unitId: string,
    partnerId: string,
    paid: boolean,
    financialAsset: string,
  ) {
    this.documentGraphqlService
      .updateDocument({
        id,
        unitId,
        partnerId,
        paid,
        financialAsset,
      })
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.infoUnitFacadeService.loadInfoUnitById(this.data.selectedUnit.id);
        this.data.selectedUnit = {
          ...this.data.selectedUnit,
          paid: paid,
        };
        // to reset dirty values
        this.formGroup.reset(this.formGroup.value);

        step.completed = true;
        this.stepper.next();
      });
  }

  getPaymentInstance(): void {
    this.paymentInstanceGraphqlService
      .getPaymentInstances({
        documentId: this.data.selectedUnit.id.toString(),
        pageContext: {
          pageSize: 10,
          cursor: null,
          pageType: PageType.Next,
        },
      })
      .subscribe((res) => {
        if (res?.paymentInstances) {
          this.paymentInstance = res?.paymentInstances?.edges[0]?.node;
          if (this.paymentInstance) {
            this.step3.completed = true;
            this.selectedIndex = STEPS.PAID;
          }
          this.formGroup
            .get('grossAmount')
            .setValue(this.paymentInstance?.financialAccounting?.totalDueAmount);
          this.formGroup.get('dueDate').setValue(this.paymentInstance?.dueDate);
        }
      });
  }

  openPartnerModal() {
    const dialogRef = this.dialog.open(CreatePartnerFormComponent, {
      width: '528px',
      maxWidth: '528px',
      minHeight: '472px',
      maxHeight: '800px',
      disableClose: true,
      data: {
        isDebtor: this.isDebtor,
      },
    });

    dialogRef.componentInstance.createdPartner.pipe(untilDestroyed(this)).subscribe((partner: Partner) => {
      this.formGroup.get('partnerId').setValue(partner.id);
      this.selectedPartnerId = partner.id;
    });
  }

  getStepNumber(): number {
    if (this.step5?.completed || this.step4?.completed || this.step3?.completed || this.step2?.completed) {
      return 3;
    }
    if (this.step1?.completed) {
      return 2;
    }
    return 1;
  }

  approve() {
    this.documentGraphqlService
      .updateDocument({
        id: this.data.selectedUnit.id.toString(),
        approved: true,
      })
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.dialogRef.close();
        const currentParams = { ...this.route.snapshot.queryParams };
        if (this.isLastInfoUnit && parseInt(currentParams?.page, 10) > 0) {
          currentParams.page = +currentParams.page - 1;
        }
        this.addToast();
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {
            page: currentParams.page,
          },
        });
      });
  }

  addToast() {
    const actionPressed = new EventEmitter<void>();
    const message =
      this.data.selectedUnit.category === Categories.OUTGOING_INVOICE
        ? this.translate.instant('views.speedFlow.approveNotificationPayed')
        : this.translate.instant(
            this.data.selectedUnit.paid
              ? 'views.speedFlow.approveNotificationPayed'
              : 'views.speedFlow.approveNotificationUnPayed',
          );

    this.toastNotificationsService.addToast({
      type: 'success',
      title: this.translate.instant('views.notifications.documentAdded'),
      action: this.translate.instant('labels.uploadNewDocument'),
      message,
      actionPressed,
    });
    actionPressed.subscribe(() => {
      this.dialogService.open(UploadDialogComponent, {
        width: '450px',
        panelClass: 'dialog-centered',
      });
    });
  }

  private countInfoUnits() {
    this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(map((infoUnits: InformationUnit[]) => infoUnits?.length))
      .subscribe((length) => {
        this.isLastInfoUnit = length === 1;
      });
  }
}
