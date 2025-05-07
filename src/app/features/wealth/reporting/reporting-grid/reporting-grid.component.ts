import { Component, input } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { ConfirmDialogService } from '@app/shared/services/local';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { filter, lastValueFrom, map } from 'rxjs';
import { ReportingWizardComponent } from '../reporting-wizard/reporting-wizard.component';

@UntilDestroy()
@Component({
  selector: 'do-reporting-grid',
  templateUrl: './reporting-grid.component.html',
  styleUrls: ['./reporting-grid.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, PipesModule, MatTooltipModule],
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

  public async deleteReport(id: string) {
    await lastValueFrom(
      this.confirmDialogService
        .open(
          'views.reporting.wizard.reportRemoveWarning',
          this.translateService.instant('actions.remove'),
          undefined,
          'dialog-danger',
        )
        .pipe(
          filter((confirm) => confirm),
          map(() => this.reportingGraphqlService.deleteWealthReport(id)),
        ),
    );
  }

  public editReport(id: string): void {
    this.dialogRef = this.matDialog.open(ReportingWizardComponent, {
      autoFocus: false,
      disableClose: true,
      data: { id },
      height: '624px',
      maxWidth: '800px',
    });
  }
}
