import { Component, signal } from '@angular/core';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { ReportingGridComponent } from './reporting-grid/reporting-grid.component';
import { ReportingWizardComponent } from './reporting-wizard/reporting-wizard.component';

@UntilDestroy()
@Component({
  selector: 'app-reporting',
  templateUrl: './reporting.component.html',
  styleUrls: ['./reporting.component.scss'],
  standalone: true,
  imports: [
    TranslateModule,
    MatIconModule,
    ReportingGridComponent,
    MatDialogModule,
    ReportingWizardComponent,
  ],
})
export class ReportingComponent {
  public wealthReports = signal<WealthReport[]>([]);

  private dialogRef: MatDialogRef<ReportingWizardComponent>;

  constructor(
    private matDialog: MatDialog,
    private reportingGraphqlService: ReportingGraphqlService,
  ) {
    this.reportingGraphqlService
      .getWealthReports()
      .pipe(untilDestroyed(this))
      .subscribe((wealthReports: WealthReport[]) => {
        this.wealthReports.update(() => wealthReports);
      });
  }

  public openReportingWizard(): void {
    this.dialogRef = this.matDialog.open(ReportingWizardComponent, { autoFocus: false });
  }
}
