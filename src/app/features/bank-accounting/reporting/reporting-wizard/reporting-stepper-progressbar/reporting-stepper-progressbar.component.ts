import { Directionality } from '@angular/cdk/bidi';
import { CdkStepper, CdkStepperModule } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmDialogService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'app-reporting-stepper-progressbar',
  templateUrl: './reporting-stepper-progressbar.component.html',
  styleUrls: ['./reporting-stepper-progressbar.component.scss'],
  standalone: true,
  imports: [TranslateModule, CdkStepperModule, CommonModule],
  providers: [{ provide: CdkStepper, useExisting: ReportingStepperProgressbarComponent }],
})
export class ReportingStepperProgressbarComponent extends CdkStepper {
  @Input() isEdit = false;

  public canChangeStep = true;

  constructor(
    private dir: Directionality,
    private changeDetectorRef: ChangeDetectorRef,
    private confirmDialogService: ConfirmDialogService,
    private route: ActivatedRoute,
    private router: Router,
    _elementRef: ElementRef<HTMLElement>,
  ) {
    super(dir, changeDetectorRef, _elementRef);
  }

  public selectStep(stepIndex: number): void {
    if (!this.canChangeStep) {
      this.confirmDialogService
        .open('views.dialogues.confirmUnsavedInfoUnitChange')
        .pipe(untilDestroyed(this))
        .subscribe((result) => {
          if (result) {
            this.moveNextStep(stepIndex);
          }
        });
    } else {
      this.moveNextStep(stepIndex);
    }
  }

  public moveNextStep(stepIndex: number) {
    const steps = [...this.steps];
    const step = steps[stepIndex];
    if (step?.completed || this.isEdit) {
      this.updateStepIndex(stepIndex + 1);
    }
  }

  public previousStep(step: number): void {
    this.previous();
  }

  public updateStepIndex(step) {
    this.selectedIndex = step - 1;
  }
}
