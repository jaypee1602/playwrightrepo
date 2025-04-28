import { Component, signal } from '@angular/core';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ComponentsModule } from '@app/shared/components/components.module';
import { PageChangeEmit, PageInfo } from '@app/shared/grapql/graphql-types';
import {
  WealthReport,
  WealthReportConnection,
  WealthReportOrderBy,
} from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { ConfirmDialogService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ReportingGridComponent } from './reporting-grid/reporting-grid.component';
import { ReportingWizardComponent } from './reporting-wizard/reporting-wizard.component';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

@UntilDestroy()
@Component({
  selector: 'app-reporting',
  templateUrl: './reporting.component.html',
  styleUrls: ['./reporting.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatIconModule, ReportingGridComponent, MatDialogModule, ComponentsModule],
})
export class ReportingComponent {
  public wealthReports = signal<WealthReport[]>([]);

  public wealthReportsPageInfo = signal<PageInfo>(null);

  private dialogRef: MatDialogRef<ReportingWizardComponent>;

  constructor(
    private matDialog: MatDialog,
    private reportingGraphqlService: ReportingGraphqlService,
    private translateService: TranslateService,
    private confirmDialogService: ConfirmDialogService,
  ) {
    this.getWealthReports();
  }

  private getWealthReports(pageInfo: PageChangeEmit = null): void {
    this.reportingGraphqlService
      .getWealthReports({
        pageContext: {
          pageType: pageInfo?.pageType,
          cursor: pageInfo?.cursor,
          pageSize: 10,
          pageOrder: PageOrder.Descending,
        },
        orderBy: WealthReportOrderBy.CREATED_AT,
      })
      .pipe(untilDestroyed(this))
      .subscribe((wealthReportsConnection: WealthReportConnection) => {
        if (!wealthReportsConnection?.edges?.length && pageInfo?.cursor) {
          this.getWealthReports();
          return;
        }

        this.wealthReports.update(() => wealthReportsConnection.edges.map((edge) => edge.node));
        this.wealthReportsPageInfo.update(() => wealthReportsConnection?.pageInfo);
      });
  }

  public openReportingWizard(): void {
    this.dialogRef = this.matDialog.open(ReportingWizardComponent, {
      autoFocus: false,
      disableClose: true,
      height: '624px',
      maxWidth: '800px',
    });
  }

  public pageChange(pageInfo: PageChangeEmit): void {
    this.getWealthReports({ pageType: pageInfo.pageType, cursor: pageInfo.cursor });
  }
}
