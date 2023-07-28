import { Directive, ElementRef, Host, Input, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ReactiveFormGroupDirective } from './reactive-form-group.directive';

@Directive({
  selector: '[libReactiveInput]',
  exportAs: 'libReactiveInput',
})
export class ReactiveInputDirective implements OnDestroy, OnInit {
  private controlName;

  private formGroup: FormGroup;

  constructor(
    @Host() private reactiveFormGroup: ReactiveFormGroupDirective,
    private elementRef: ElementRef,
  ) {}

  @Input()
  set formControlName(value: string | number) {
    this.controlName = value;
    this.attachFormControl();
  }

  @Input() public isDisabled = false;

  @Input() set removedFormGroup(value) {
    this.formGroup = value;
  }

  @Input() public prefillValue?: { formGroup: FormGroup; value: string };

  public ngOnInit(): void {
    if (this.prefillValue?.formGroup) {
      this.prefillConrolValue(this.prefillValue);
    }
  }

  public ngOnDestroy(): void {
    this.removeFormControl();
  }

  public prefillConrolValue({ formGroup, value }): void {
    if (formGroup && value && !formGroup.get(this.controlName)?.value) {
      formGroup.get(this.controlName).setValue(value);
    }
  }

  private removeFormControl(): void {
    const controlName = this.elementRef?.nativeElement?.attributes?.formcontrolname?.nodeValue;
    if (this.formGroup && controlName) {
      this.reactiveFormGroup.removeControl(this.formGroup, controlName);
    }
  }

  private attachFormControl(): void {
    const { controlName } = this;
    if (typeof controlName !== 'undefined') {
      this.reactiveFormGroup.registerControl(
        controlName,
        new FormControl({ value: null, disabled: this.isDisabled }),
      );
    }
  }
}
