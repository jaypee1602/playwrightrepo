import { LanguageService } from '@app/shared/services/language/language.service';
import { ViewModes } from './../@types/journal-entries-export.model';
import { Router, ActivatedRoute } from '@angular/router';
import {Component, Input, OnInit} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ExportReport } from '../@types/journal-entries-export.model';

declare interface ExportReportAugmented extends ExportReport {
  $name: string;
}


@Component({
  selector: 'do-journal-entries-export-review-grid',
  templateUrl: './journal-entries-export-review-grid.component.html',
  styleUrls: ['./journal-entries-export-review-grid.component.scss']
})
export class JournalEntriesExportReviewGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];

  private _exportReports: ExportReportAugmented[];

  @Input() set exportReports(exportReports: ExportReportAugmented[]) {
    if (exportReports) {
      this._exportReports = exportReports;
      this.addSemanticReportName();
      this.displayedColumns = ['yearMonthColumn', 'exportedColumn', 'availableColumn', 'containersColumn'];
      this.initTable();
    }
  }

  @Input() viewMode: ViewModes;
  @Input() yearMonth: ViewModes;

  constructor(
    private languageService: LanguageService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
  }

  ngOnInit() {
  }

  private initTable(data = this._exportReports) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  setSelection(viewMode: string, report: ExportReportAugmented) {
    if (report[viewMode] === 0) {
      return;
    }
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { yearMonth: report.yearMonth, viewMode },
      queryParamsHandling: 'merge'
    });
  }

  private addSemanticReportName() {
    if (!this._exportReports) {
      return;
    }

    this._exportReports = this._exportReports
      .map(report => {
        const yearMonthArray = report.yearMonth.split('-');

        return {
          ...report,
          $name: `${yearMonthArray[0]} ${this.languageService.getMonthByNumber(+yearMonthArray[1])}`
        };
      });
  }

}
