import { CdkStepperModule } from '@angular/cdk/stepper';
import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { RefObject } from '@app/shared/models';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { RefObjectsApiService } from '@app/shared/services/api';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import { PageType } from '@app/shared/grapql/graphql-types';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.type';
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

@UntilDestroy()
@Component({
  selector: 'app-reporting-wizard',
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
  ],
})
export class ReportingWizardComponent implements OnInit {
  bankAccounts = signal<BankAccountsType[]>([]);

  refObjects = signal<RefObject[]>([]);

  financialAssets = signal<FinancialAsset[]>([]);

  constructor(
    private bankAccountsGraphqlService: BankAccountsGraphqlService,
    private refObjectsApiService: RefObjectsApiService,
    private financialAssetsGraphqlService: FinancialAssetsGraphqlService,
  ) {}

  ngOnInit(): void {
    this.getAllRefObject();
  }

  @ViewChild('stepper') stepper: ReportingStepperProgressbarComponent;

  public nextStep(): void {
    this.stepper.next();
  }

  public previousStep(): void {
    this.stepper.previous();
  }

  private getFinancialAssets() {
    this.financialAssetsGraphqlService
      .getFinancialAssets({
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
                unitName: this.refObjects().find((refObject) => refObject.id.toString() === node.unitId).name,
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
              unitName: this.refObjects().find((refObject) => refObject.id.toString() === account.unitId)
                ?.name,
            };
          });
        }),
      );
    });
  }
}
