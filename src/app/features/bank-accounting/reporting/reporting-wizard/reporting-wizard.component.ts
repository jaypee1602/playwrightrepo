import { CdkStepperModule } from '@angular/cdk/stepper';
import { Component, ViewChild } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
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
export class ReportingWizardComponent {
  @ViewChild('stepper') stepper: ReportingStepperProgressbarComponent;

  public nextStep(): void {
    this.stepper.next();
  }

  public previousStep(): void {
    this.stepper.previous();
  }
}
