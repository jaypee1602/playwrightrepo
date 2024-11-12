import { NgClass } from '@angular/common';
import { Component, effect, input } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { WealthReport } from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-report-type',
  templateUrl: './reporting-report-type.component.html',
  styleUrls: ['./reporting-report-type.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatRadioModule, FormsModule, NgClass, ReactiveFormsModule],
})
export class ReportingReportTypeComponent {
  public reportTypeForm: FormGroup;

  wealthReportForEdit = input<WealthReport>(null);

  get isMultipleSelected(): boolean {
    return this.reportTypeForm.get('multipleUnits').value;
  }

  constructor(private formBuilder: FormBuilder) {
    this.initReportTypeForm();
    this.watchSignalChanges();
  }

  private watchSignalChanges(): void {
    effect(() => {
      if (this.wealthReportForEdit()) {
        this.reportTypeForm
          .get('multipleUnits')
          .setValue(this.wealthReportForEdit().multipleUnits, { emitEvent: false });
      }
    });
  }

  private initReportTypeForm(): void {
    this.reportTypeForm = this.formBuilder.group({
      multipleUnits: true,
    });
  }
}
