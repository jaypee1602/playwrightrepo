import { Directive, ElementRef, Host, Input, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ReactiveFormGroupDirective } from './reactive-form-group.directive';

@Directive({
  selector: '[libReactiveInput]',
  exportAs: 'libReactiveInput',
})
export class ReactiveInputDirective implements OnDestroy, OnInit {
  private controlName: string;

  private formGroup: FormGroup;

  constructor(
    @Host() private reactiveFormGroup: ReactiveFormGroupDirective,
    private elementRef: ElementRef,
  ) {}

  @Input()
  set formControlName(value: string) {
    this.controlName = value;
    this.attachFormControl();
  }

  @Input() public isDisabled = false;

  @Input() set removedFormGroup(value: FormGroup) {
    this.formGroup = value;
  }

  @Input() public prefillValue?: { formGroup: FormGroup; value: string };

  public ngOnInit(): void {
    if (this.prefillValue?.formGroup) {
      this.prefillControlValue(this.prefillValue);
    }
  }

  public ngOnDestroy(): void {
    this.removeFormControl();
  }

  public prefillControlValue({ formGroup, value }: { formGroup: FormGroup; value: string }): void {
    const control = formGroup.get(this.controlName);
    if (formGroup && value && control && !control.value) {
      control.setValue(value);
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
      const control = new FormControl({ value: null, disabled: this.isDisabled });
      this.reactiveFormGroup.registerControl(controlName, control);
    }
  }
}
