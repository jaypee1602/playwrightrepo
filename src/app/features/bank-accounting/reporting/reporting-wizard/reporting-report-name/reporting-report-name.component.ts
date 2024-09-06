import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-report-name',
  templateUrl: './reporting-report-name.component.html',
  styleUrls: ['./reporting-report-name.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatFormFieldModule, MatInputModule],
})
export class ReportingReportNameComponent {}
