import { Component } from '@angular/core';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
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
  public reports = [];

  private dialogRef: MatDialogRef<ReportingWizardComponent>;

  constructor(private matDialog: MatDialog) {
    this.openReportingWizard();
  }

  public openReportingWizard(): void {
    this.dialogRef = this.matDialog.open(ReportingWizardComponent, { autoFocus: false });
  }
}
