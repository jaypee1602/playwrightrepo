import { Component, Input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

const ELEMENT_DATA = [
  {
    reportName: 'Report Vermögen für Commerzbank',
    createDate: '03.04.2024',
    latestUpdate: '06.07.2024',
    actions: '',
  },
];

@UntilDestroy()
@Component({
  selector: 'app-reporting-grid',
  templateUrl: './reporting-grid.component.html',
  styleUrls: ['./reporting-grid.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule],
})
export class ReportingGridComponent {
  @Input() reports = [];

  public displayedColumns: string[] = ['reportName', 'createDate', 'latestUpdate', 'actions'];

  public dataSource = ELEMENT_DATA;
}
