import { CdkStepperModule } from '@angular/cdk/stepper';
import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { BankGraphqlService } from '@app/shared/services/graphql/bank.graphql.service';
import { BankConnectionType } from '@app/shared/grapql/graphql-types';
import { EnumBankType } from '@app/shared/models';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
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

  constructor(private bankAccountsGraphqlService: BankAccountsGraphqlService) {}

  ngOnInit(): void {
    this.getBankConnections();
  }

  @ViewChild('stepper') stepper: ReportingStepperProgressbarComponent;

  public nextStep(): void {
    this.stepper.next();
  }

  public previousStep(): void {
    this.stepper.previous();
  }

  private getBankConnections() {
    this.bankAccountsGraphqlService.getBankConnections().subscribe((res) => {
      this.bankAccounts.update(() =>
        res
          .flatMap((connection) => connection.bankAccounts)
          .filter((account) => account.type === EnumBankType.Checking),
      );
      console.warn(this.bankAccounts());
    });
  }
}
