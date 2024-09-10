import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-empty-step',
  templateUrl: './reporting-empty-step.component.html',
  styleUrls: ['./reporting-empty-step.component.scss'],
  standalone: true,
  imports: [TranslateModule],
})
export class ReportingEmptyStepComponent {}
