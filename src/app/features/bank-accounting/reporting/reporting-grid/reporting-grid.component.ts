import { Component, input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { ReportingGraphqlService } from '@app/shared/services/graphql/reporting.graphql.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-grid',
  templateUrl: './reporting-grid.component.html',
  styleUrls: ['./reporting-grid.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule],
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
}
