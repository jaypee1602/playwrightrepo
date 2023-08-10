import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { WizardStep } from '@app/shared/constants/wizard.constants';

@UntilDestroy()
@Component({
  selector: 'do-initial-step',
  templateUrl: './initial-step.component.html',
  styleUrls: ['./initial-step.component.scss'],
})
export class InitialStepComponent {
  public wizardStep = WizardStep;

  constructor(public formWizardService: FormWizardService) {}

  public next() {
    this.formWizardService.setStep(this.wizardStep.progressbar);
  }
}
