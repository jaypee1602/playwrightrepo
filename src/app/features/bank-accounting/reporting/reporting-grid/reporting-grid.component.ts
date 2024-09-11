import { Component, input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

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

  constructor(private reportingGraphqlService: ReportingGraphqlService) {}

  public getReportUrl(id: string): void {
    this.reportingGraphqlService.getWealthReportUrl(id).subscribe((url) => {
      window.open(url, '_blank');
    });
  }

  public deleteReport(id: string): void {
    this.reportingGraphqlService.deleteWealthReport(id).subscribe((value) => {
      // todo (message that unit is successfully deleted);
    });
  }
}
