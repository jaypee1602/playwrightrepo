import { ChangeDetectorRef, Component, ElementRef, Input } from '@angular/core';
import { CdkStepper } from '@angular/cdk/stepper';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { Directionality } from '@angular/cdk/bidi';
import { ActivatedRoute, Router } from '@angular/router';

@UntilDestroy()
@Component({
  selector: 'do-stepper',
  templateUrl: './stepper.component.html',
  styleUrls: ['./stepper.component.scss'],
  providers: [{ provide: CdkStepper, useExisting: StepperComponent }],
})
export class StepperComponent extends CdkStepper {
  public canChangeStep = true;

  @Input() currentRouterList: string[];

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
            this.movieNextStep(stepIndex);
          }
        });
    } else {
      this.movieNextStep(stepIndex);
    }
  }

  public movieNextStep(stepIndex: number) {
    this.canChangeStep = true;
    const steps = [...this.steps];
    const step = steps[stepIndex];
    if (step?.completed) {
      this.changeUrl(stepIndex + 1);
    }
  }

  public previousStep(step: number): void {
    this.previous();
    this.changeUrl(step - 1);
  }

  public changeUrl(step) {
    this.selectedIndex = step - 1;
    let qParams;
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      qParams = { ...params };
      qParams.step = step;
    });

    this.router.navigate(this.currentRouterList, {
      queryParams: qParams,
      queryParamsHandling: 'merge',
    });
  }
}
