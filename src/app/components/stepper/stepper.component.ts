import { ChangeDetectorRef, Component, ElementRef } from '@angular/core';
import { CdkStepper } from '@angular/cdk/stepper';
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { ConfirmDialogService } from "@app/shared/services/confirm-dialog/confirm-dialog.service";
import { Directionality } from "@angular/cdk/bidi";

@UntilDestroy()
@Component({
  selector: 'do-stepper',
  templateUrl: './stepper.component.html',
  styleUrls: ['./stepper.component.scss'],
  providers: [{ provide: CdkStepper, useExisting: StepperComponent }],
})
export class StepperComponent extends CdkStepper {
  public canChangeStep: boolean = true;

  constructor(
    private dir: Directionality,
    private changeDetectorRef: ChangeDetectorRef,
    private confirmDialogService: ConfirmDialogService,
    _elementRef: ElementRef<HTMLElement>,
    ) {
    super(dir, changeDetectorRef, _elementRef);
  }

  selectStep(stepIndex: number): void {
    if(!this.canChangeStep) {
      this.confirmDialogService
        .open('views.dialogues.confirmUnsavedInfoUnitChange')
        .pipe(untilDestroyed(this))
        .subscribe((result) => {
          if (result) {
            this.movieNextStep(stepIndex);
          }
        });
    } else {
      this.movieNextStep(stepIndex);
    }
  }

  movieNextStep(stepIndex: number) {
    this.canChangeStep = true;
    const steps = [...this.steps];
    const step = steps[stepIndex];
    if (step?.completed) {
      this.selectedIndex = stepIndex;
    }
  }
}
