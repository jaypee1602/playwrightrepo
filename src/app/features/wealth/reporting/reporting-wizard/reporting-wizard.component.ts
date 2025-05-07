import { CdkStepperModule } from '@angular/cdk/stepper';
import { AfterViewInit, Component, computed, Inject, OnInit, signal, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EditBookingDialogComponent } from '@app/features/accounting/bookings-review/edit-booking-dialog/edit-booking-dialog.component';
import { PageType } from '@app/shared/grapql/graphql-types';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { RefObject } from '@app/shared/models';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { RefObjectsApiService } from '@app/shared/services/api';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { ConfirmDialogService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { filter, finalize } from 'rxjs';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { ReportingAssetsComponent } from './reporting-assets/reporting-assets.component';
import { ReportingCashComponent } from './reporting-cash/reporting-cash.component';
import { ReportingDownloadPageComponent } from './reporting-download-page/reporting-download-page.component';
import { ReportingInitialPageComponent } from './reporting-initial-page/reporting-initial-page.component';
import { ReportingLiabilitiesComponent } from './reporting-liabilities/reporting-liabilities.component';
import { ReportingRealEstateComponent } from './reporting-real-estate/reporting-real-estate.component';
import { ReportingReportNameComponent } from './reporting-report-name/reporting-report-name.component';
import { ReportingReportTypeComponent } from './reporting-report-type/reporting-report-type.component';
import { ReportingSecuritiesComponent } from './reporting-securities/reporting-securities.component';
import { ReportingStepperProgressbarComponent } from './reporting-stepper-progressbar/reporting-stepper-progressbar.component';
import { ReportingUnitsComponent } from './reporting-units/reporting-units.component';

enum ReportingWizardGeneralSteps {
  Initial = 'Initial',
  Type = 'Type',
  Name = 'Name',
  Stepper = 'Stepper',
  Download = 'Download',
}

@UntilDestroy()
@Component({
  selector: 'do-reporting-wizard',
  templateUrl: './reporting-wizard.component.html',
  styleUrls: ['./reporting-wizard.component.scss'],
  standalone: true,
  imports: [
    TranslateModule,
    MatDialogModule,
    ReportingInitialPageComponent,
    ReportingReportTypeComponent,
    ReportingReportNameComponent,
    ReportingStepperProgressbarComponent,
    ReportingUnitsComponent,
    ReportingCashComponent,
    ReportingSecuritiesComponent,
    ReportingRealEstateComponent,
    ReportingAssetsComponent,
    ReportingLiabilitiesComponent,
    ReportingDownloadPageComponent,
    CdkStepperModule,
    MatProgressSpinnerModule,
    PipesModule,
  ],
  providers: [LocalizedDatePipe],
})
export class ReportingWizardComponent implements OnInit, AfterViewInit {
  @ViewChild('stepper') stepper: ReportingStepperProgressbarComponent;

  @ViewChild('reportTypeComponent') reportTypeComponent: ReportingReportTypeComponent;

  @ViewChild('reportNameComponent') reportNameComponent: ReportingReportNameComponent;

  @ViewChild('reportingUnitsComponent') reportingUnitsComponent: ReportingUnitsComponent;

  @ViewChild('reportingCashComponent') reportingCashComponent: ReportingCashComponent;

  @ViewChild('reportingSecuritiesComponent') reportingSecuritiesComponent: ReportingSecuritiesComponent;

  @ViewChild('reportingRealEstateComponent') reportingRealEstateComponent: ReportingRealEstateComponent;

  @ViewChild('reportingAssetsComponent') reportingAssetsComponent: ReportingAssetsComponent;

  @ViewChild('reportingLiabilitiesComponent') reportingLiabilitiesComponent: ReportingLiabilitiesComponent;

  bankAccounts = signal<BankAccountsType[]>([]);

  refObjects = signal<RefObject[]>([]);

  financialAssets = signal<FinancialAsset[]>([]);

  selectedUnits = signal<number[]>([]);

  reportTypeMultiple = signal<boolean>(true);

  reportSaving = signal<boolean>(false);

  wealthReportForEdit = signal<WealthReport>(null);

  public unitsFormChanged = false;

  filteredBankAccountsWithUnitId = computed(() => {
    return this.bankAccounts()?.filter((value) => this.selectedUnits()?.includes(+value.unitId));
  });

  filteredFinancialAssetsWithUnitId = computed(() => {
    return this.financialAssets()?.filter((value) => this.selectedUnits()?.includes(+value.unitId));
  });

  public reportingWizardGeneralSteps = ReportingWizardGeneralSteps;

  public generalSteps = [
    {
      title: '',
      step: this.reportingWizardGeneralSteps.Initial,
    },
    {
      title: this.translateService.instant('views.reporting.wizard.reportTypeTitle'),
      step: this.reportingWizardGeneralSteps.Type,
    },
    {
      title: '',
      step: this.reportingWizardGeneralSteps.Name,
    },
    {
      title: '',
      step: this.reportingWizardGeneralSteps.Stepper,
    },
    {
      title: '',
      step: this.reportingWizardGeneralSteps.Download,
    },
  ];

  public activeGeneralStepIndex = 0;

  public hideBackButtonForEdit = false;

  private newlySavedReportId: string = null;

  get reportName(): string {
    return this.reportNameComponent?.nameForm?.get('name')?.value || this.generateReportNameForEmptyCase();
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public editableWealthReport: { id: string },
    private bankAccountsGraphqlService: BankAccountsGraphqlService,
    private reportingGraphqlService: ReportingGraphqlService,
    private refObjectsApiService: RefObjectsApiService,
    private financialAssetsGraphqlService: FinancialAssetsGraphqlService,
    private translateService: TranslateService,
    private confirmDialogService: ConfirmDialogService,
    private dialogRef: MatDialogRef<EditBookingDialogComponent>,
    private localizedDatePipe: LocalizedDatePipe,
  ) {
    this.getAllRefObject();
    this.watchDialogCloseAttempts();
  }

  ngOnInit(): void {
    if (this.editableWealthReport?.id) {
      this.editFlow();
    }
  }

  ngAfterViewInit(): void {
    this.unitsFormChange();
    this.reportTypeFormChange();
  }

  private editFlow(): void {
    this.hideBackButtonForEdit = true;
    this.setSpecifiStepForEditFlow();
    this.fetchWealthReportForEdit(this.editableWealthReport.id);
  }

  private setSpecifiStepForEditFlow(): void {
    this.activeGeneralStepIndex = 2;
  }

  private fetchWealthReportForEdit(id: string): void {
    this.reportingGraphqlService.getWealthReport(id).subscribe((wealthReport) => {
      this.wealthReportForEdit.update(() => wealthReport);
      this.selectedUnits.update(() => wealthReport.unitIds?.map((unitId) => +unitId));
      this.reportTypeMultiple.update(() => this.wealthReportForEdit().multipleUnits);
    });
  }

  private generateReportNameForEmptyCase(): string {
    const date = new Date();

    return this.translateService.instant('views.reporting.wizard.repordDefaultName', {
      date: `${this.localizedDatePipe.transform(date.toString(), 'dd.MM.yyyy')}`,
    });
  }

  private reportTypeFormChange(): void {
    this.reportTypeComponent.reportTypeForm
      .get('multipleUnits')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.reportTypeMultiple.update(() => value);
        if (this.reportingUnitsComponent) {
          this.reportingUnitsComponent.detached = [];
          this.reportingUnitsComponent.initSelection();
          this.reportingUnitsComponent.unitsForm.setValue({ unitIds: [] });
        }
      });
  }

  private unitsFormChange(): void {
    this.reportingUnitsComponent.unitsForm
      .get('unitIds')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        if (Array.isArray(value)) {
          this.selectedUnits.update(() => value);
        } else {
          this.selectedUnits.update(() => [value]);
        }

        this.cleanUpCompletedSteps();
        this.unitsFormChanged = true;
      });
  }

  cleanUpCompletedSteps(): void {
    this.stepper.reset();
    setTimeout(() => {
      this.reportingCashComponent?.initSelection();
      this.reportingSecuritiesComponent?.initSelection();
      this.reportingRealEstateComponent?.initSelection();
      this.reportingAssetsComponent?.initSelection();
      this.reportingLiabilitiesComponent?.initSelection();
    });
  }

  private createOrUpdateReport(): void {
    const accountIds = [
      ...this.reportingCashComponent.getSelectedIds(true),
      ...this.reportingSecuritiesComponent.getSelectedIds(true),
      ...this.reportingLiabilitiesComponent.getSelectedIds(true),
    ];
    const assetIds = [
      ...this.reportingAssetsComponent.getSelectedIds(),
      ...this.reportingRealEstateComponent.getSelectedIds(),
      ...this.reportingCashComponent.getSelectedIds(false),
      ...this.reportingSecuritiesComponent.getSelectedIds(false),
      ...this.reportingLiabilitiesComponent.getSelectedIds(false),
    ];

    const unitIds = [...new Set(this.selectedUnits())];

    const dataToSend: Partial<WealthReport> = {
      name: this.reportName,
      unitIds,
      accountIds,
      assetIds,
      completed: true,
    };

    this.reportSaving.update(() => true);

    if (this.editableWealthReport?.id) {
      dataToSend.id = this.wealthReportForEdit()?.id;
      this.reportingGraphqlService
        .updateWealthReport(dataToSend)
        .pipe(
          untilDestroyed(this),
          finalize(() => this.reportSaving.update(() => false)),
        )
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .subscribe((value: any) => {
          this.nextGeneralStep();
          this.newlySavedReportId = value?.data?.updateWealthReport?.id;
        });
    } else {
      dataToSend.multipleUnits = this.reportTypeMultiple();
      this.reportingGraphqlService
        .createWealthReport(dataToSend)
        .pipe(
          untilDestroyed(this),
          finalize(() => this.reportSaving.update(() => false)),
        )
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .subscribe((value: any) => {
          this.nextGeneralStep();
          this.newlySavedReportId = value?.data?.createWealthReport?.id;
        });
    }
  }

  public getReportUrl(): void {
    this.reportingGraphqlService.getWealthReportUrl(this.newlySavedReportId).subscribe((url) => {
      this.openReport(url);
    });
  }

  private openReport(url: string): void {
    window.open(url, '_blank');
    this.dialogRef.close();
  }

  public nextStep(): void {
    if (this.stepper.selectedIndex === this.stepper.steps.length - 1) {
      this.createOrUpdateReport();
    } else {
      this.stepper.next();
    }
  }

  public previousStep(): void {
    if (this.stepper.selectedIndex === 0) {
      this.previousGeneralStep();
    } else {
      this.stepper.previous();
    }
  }

  public nextGeneralStep(): void {
    this.activeGeneralStepIndex += 1;
  }

  public previousGeneralStep(): void {
    this.activeGeneralStepIndex -= 1;
  }

  private getFinancialAssets() {
    this.financialAssetsGraphqlService
      .getFinancialAssets({
        archived: false,
        pageContext: {
          cursor: null,
          pageType: PageType.Next,
          pageSize: 1000,
        },
      })
      .subscribe((res) => {
        this.financialAssets.update(() =>
          res?.edges
            .map((edge) => edge.node)
            .map((node) => {
              return {
                ...node,
                unitName: this.generateUnitName(this.findRefObjectWithUnitId(node)),
              };
            }),
        );
      });
  }

  private getAllRefObject() {
    this.refObjectsApiService.getAllRefObjects().subscribe((res) => {
      this.refObjects.update(() => res);
      this.getBankConnections();
      this.getFinancialAssets();
    });
  }

  private getBankConnections() {
    this.bankAccountsGraphqlService.getBankConnections().subscribe((res) => {
      this.bankAccounts.update(() =>
        res.flatMap((connection) => {
          return connection.bankAccounts.map((account) => {
            return {
              ...account,
              connectionId: connection.id,
              bank: connection.bank,
              unitName: this.generateUnitName(this.findRefObjectWithUnitId(account)),
            };
          });
        }),
      );
    });
  }

  private findRefObjectWithUnitId(item: { unitId: string }): RefObject {
    return this.refObjects().find((refObject) => refObject.id.toString() === item.unitId);
  }

  private generateUnitName(refObject: RefObject): string {
    if (refObject?.name) {
      return refObject.name;
    }

    if (refObject?.firstName && refObject?.lastName) {
      return `${refObject.firstName} ${refObject.lastName}`;
    }

    return '';
  }

  private skipConfirmationOnClose(): boolean {
    return this.activeGeneralStepIndex === 0 || this.activeGeneralStepIndex === this.generalSteps.length - 1;
  }

  public closeModal(): void {
    this.onCloseAttempt();
  }

  private watchDialogCloseAttempts(): void {
    this.dialogRef.backdropClick().subscribe(() => {
      this.onCloseAttempt();
    });
  }

  private onCloseAttempt(): void {
    if (this.skipConfirmationOnClose()) {
      this.dialogRef.close();
    } else {
      this.openConfirmationDialogOnCloseAttempt();
    }
  }

  private openConfirmationDialogOnCloseAttempt(): void {
    this.confirmDialogService
      .open(
        'views.reporting.wizard.confirmWizardCloseTitle',
        this.translateService.instant('views.reporting.wizard.confirmWizardCloseButton'),
        undefined,
        'dialog-danger',
        this.translateService.instant('views.reporting.wizard.confirmWizardCloseDescription'),
      )
      .pipe(filter((confirm) => confirm))
      .subscribe(() => {
        this.dialogRef.close();
      });
  }

  public getWizardTitleName(): string {
    const activeStep = this.generalSteps[this.activeGeneralStepIndex];
    if (activeStep.step === ReportingWizardGeneralSteps.Stepper) {
      return this.reportName;
    }

    return activeStep.title;
  }
}
