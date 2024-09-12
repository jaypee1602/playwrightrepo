import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-initial-page',
  templateUrl: './reporting-initial-page.component.html',
  styleUrls: ['./reporting-initial-page.component.scss'],
  standalone: true,
  imports: [TranslateModule],
})
export class ReportingInitialPageComponent {}
