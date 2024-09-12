import { Component, input } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { ConfirmDialogService } from '@app/shared/services/local';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { ReportingWizardComponent } from '../reporting-wizard/reporting-wizard.component';

@UntilDestroy()
@Component({
  selector: 'app-reporting-grid',
  templateUrl: './reporting-grid.component.html',
  styleUrls: ['./reporting-grid.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, PipesModule],
})
export class ReportingGridComponent {
  wealthReports = input<WealthReport[]>([]);

  public displayedColumns: string[] = ['name', 'createdAt', 'updatedAt', 'actions'];

  private dialogRef: MatDialogRef<ReportingWizardComponent>;

  constructor(
    private reportingGraphqlService: ReportingGraphqlService,
    private matDialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
  ) {}

  public getReportUrl(id: string): void {
    this.reportingGraphqlService.getWealthReportUrl(id).subscribe((url) => {
      window.open(url, '_blank');
    });
  }

  public deleteReport(id: string): void {
    this.confirmDialogService
      .open(
        'views.reporting.wizard.reportRemoveWarning',
        this.translateService.instant('actions.remove'),
        undefined,
        'dialog-danger',
      )
      .pipe(filter((confirm) => confirm))
      .subscribe(() => {
        this.reportingGraphqlService.deleteWealthReport(id).subscribe((value) => {
          // todo (message that unit is successfully deleted);
        });
      });
  }

  public editReport(id: string): void {
    this.dialogRef = this.matDialog.open(ReportingWizardComponent, {
      autoFocus: false,
      disableClose: true,
      data: { id },
    });

    this.dialogRef.backdropClick().subscribe(() => {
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
    });
  }
}
