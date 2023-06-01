import { ChangeDetectorRef, Component, ElementRef } from '@angular/core';
import { CdkStepper } from '@angular/cdk/stepper';
import { UntilDestroy } from '@ngneat/until-destroy';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { Directionality } from '@angular/cdk/bidi';
import { ActivatedRoute, Router } from '@angular/router';

@UntilDestroy()
@Component({
  selector: 'do-progressbar',
  templateUrl: './progressbar.component.html',
  styleUrls: ['./progressbar.component.scss'],
  providers: [{ provide: CdkStepper, useExisting: ProgressbarComponent }],
})
export class ProgressbarComponent extends CdkStepper {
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
}
