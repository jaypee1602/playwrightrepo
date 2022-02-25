import { Component } from '@angular/core';
import { CdkStepper } from '@angular/cdk/stepper';

@Component({
  selector: 'do-stepper',
  templateUrl: './stepper.component.html',
  styleUrls: ['./stepper.component.scss'],
  providers: [{ provide: CdkStepper, useExisting: StepperComponent }],
})
export class StepperComponent extends CdkStepper {
  selectStep(stepIndex: number): void {
    const steps = [...this.steps];
    const step = steps[stepIndex];
    if (step?.completed) {
      this.selectedIndex = stepIndex;
    }
  }
}
