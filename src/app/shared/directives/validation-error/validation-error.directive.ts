import { AfterViewInit, Directive, ElementRef, HostListener, Input, OnDestroy } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import * as moment from 'moment';

@Directive({
  selector: 'mat-error[doValidationError]',
})
export class ValidationErrorDirective implements AfterViewInit, OnDestroy {

  @Input() private doValidationError: AbstractControl;
  private subscription = new Subject();

  constructor(private el: ElementRef<HTMLElement>, private translate: TranslateService) {}

  @HostListener('click')
  onClick() {
    this.checkValidStatus();
  }

  ngAfterViewInit() {
    this.checkValidStatus();
    this.doValidationError.valueChanges.pipe(takeUntil(this.subscription)).subscribe(() => {
      this.checkValidStatus();
      this.doValidationError.markAsTouched();
    });
  }

  checkValidStatus() {
    if (this.doValidationError.invalid) {
      const errorKey = Object.keys(this.doValidationError.errors)[0];
      this.setErrorTranslation(errorKey, this.doValidationError.errors[errorKey]);
    } else {
      this.el.nativeElement.innerText = '';
    }
  }

  setErrorTranslation(key: string, params: any) {
    this.translate
      .get(`validations.${key}`, this.getValidationParams(key, params))
      .pipe(takeUntil(this.subscription))
      .subscribe(res => {
        this.el.nativeElement.innerText = res;
      });
  }

  getValidationParams(key: string, params: any) {
    switch (key) {
      case 'matDatetimePickerMin':
        return { min: moment(params.min).format('MM/DD/yyyy hh:mm A') };
      case 'matDatetimePickerMax':
        return { max: moment(params.max).format('MM/DD/yyyy hh:mm A') };
      default:
        return params;
    }
  }

  ngOnDestroy() {
    this.subscription.next();
    this.subscription.complete();
  }
}
