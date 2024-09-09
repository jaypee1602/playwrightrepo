import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-report-type',
  templateUrl: './reporting-report-type.component.html',
  styleUrls: ['./reporting-report-type.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatRadioModule, FormsModule, NgClass],
})
export class ReportingReportTypeComponent {}
