import { CdkStepperModule } from '@angular/cdk/stepper';
import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { BankGraphqlService } from '@app/shared/services/graphql/bank.graphql.service';
import { BankConnectionType } from '@app/shared/grapql/graphql-types';
import { EnumBankType, RefObject, RefObjectType } from '@app/shared/models';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { forkJoin } from 'rxjs';
import { RefObjectsApiService } from '@app/shared/services/api';
import { ReportingAssetsComponent } from './reporting-assets/reporting-assets.component';
import { ReportingCashComponent } from './reporting-cash/reporting-cash.component';
import { ReportingCompanyComponent } from './reporting-company/reporting-company.component';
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
    ReportingCompanyComponent,
    ReportingAssetsComponent,
    ReportingLiabilitiesComponent,
    ReportingDownloadPageComponent,
    CdkStepperModule,
  ],
})
export class ReportingWizardComponent implements OnInit {
  bankAccounts = signal<BankAccountsType[]>([]);

  refObjects = signal<RefObject[]>([]);

  constructor(
    private bankAccountsGraphqlService: BankAccountsGraphqlService,
    private refObjectsApiService: RefObjectsApiService,
  ) {}

  ngOnInit(): void {
    this.getAllRefObject();
    // this.getBankConnections();
  }

  @ViewChild('stepper') stepper: ReportingStepperProgressbarComponent;

  public nextStep(): void {
    this.stepper.next();
  }

  public previousStep(): void {
    this.stepper.previous();
  }

  private getAllRefObject() {
    this.refObjectsApiService.getAllRefObjects().subscribe((res) => {
      this.refObjects.update(() => res);
      this.getBankConnections();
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
