import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'do-reporting-download-page',
  templateUrl: './reporting-download-page.component.html',
  styleUrls: ['./reporting-download-page.component.scss'],
  standalone: true,
  imports: [TranslateModule],
})
export class ReportingDownloadPageComponent {}
