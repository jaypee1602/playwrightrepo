import { AfterViewInit, Directive, ElementRef, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { DateTime } from 'luxon';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Directive({
  selector: 'mat-error[doValidationError]',
})
export class ValidationErrorDirective implements AfterViewInit {
  @Input() private doValidationError: AbstractControl;

  constructor(
    private el: ElementRef<HTMLElement>,
    private translate: TranslateService,
  ) {}

  @HostListener('click') onClick(): void {
    this.checkValidStatus();
  }

  ngAfterViewInit(): void {
    this.checkValidStatus();
    this.doValidationError.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.checkValidStatus();
      this.doValidationError.markAsTouched();
    });
  }

  checkValidStatus(): void {
    if (this.doValidationError.invalid) {
      const errorKey = Object.keys(this.doValidationError.errors)[0];
      this.setErrorTranslation(errorKey, this.doValidationError.errors[errorKey]);
    } else {
      this.el.nativeElement.innerText = '';
    }
  }

  setErrorTranslation(key: string, params: { min: string; max: string }): void {
    this.translate
      .get(`validations.${key}`, this.getValidationParams(key, params))
      .pipe(untilDestroyed(this))
      .subscribe((res) => {
        this.el.nativeElement.innerText = res;
      });
  }

  getValidationParams(
    key: string,
    params: { min: string; max: string },
  ): { min: string } | { max: string } | { min: string; max: string } {
    switch (key) {
      case 'matDatetimePickerMin':
        return { min: DateTime.fromISO(params.min).toFormat('MM/dd/yyyy t') };
      case 'matDatetimePickerMax':
        return { max: DateTime.fromISO(params.max).toFormat('MM/dd/yyyy t') };
      default:
        return params;
    }
  }
}
