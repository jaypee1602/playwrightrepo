import { Component, effect, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-report-name',
  templateUrl: './reporting-report-name.component.html',
  styleUrls: ['./reporting-report-name.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
})
export class ReportingReportNameComponent {
  public nameForm: FormGroup;

  wealthReportForEdit = input<WealthReport>(null);

  constructor(private formBuilder: FormBuilder) {
    this.initNameForm();
    this.watchSignalChanges();
  }

  private watchSignalChanges(): void {
    effect(() => {
      if (this.wealthReportForEdit()?.name) {
        this.nameForm.get('name').setValue(this.wealthReportForEdit().name);
      }
    });
  }

  private initNameForm(): void {
    this.nameForm = this.formBuilder.group({
      name: [null],
    });
  }
}
