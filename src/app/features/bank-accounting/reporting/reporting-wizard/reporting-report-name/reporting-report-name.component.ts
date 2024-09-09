import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
  imports: [TranslateModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
})
export class ReportingReportNameComponent {
  public nameForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.initNameForm();
  }

  private initNameForm(): void {
    this.nameForm = this.formBuilder.group({
      name: [null],
    });
  }
}
