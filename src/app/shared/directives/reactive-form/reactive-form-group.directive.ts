// eslint-disable-next-line max-classes-per-file
import { Directive, forwardRef, Host, OnInit, Optional, SkipSelf, Input } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, FormGroupDirective } from '@angular/forms';

export abstract class ReactiveControlContainer {
  abstract registerControl(name: string, control: AbstractControl): void;
}

const reactiveFormGroupDirectiveProvider = {
  provide: ReactiveControlContainer,
  // eslint-disable-next-line @typescript-eslint/no-use-before-define
  useExisting: forwardRef(() => ReactiveFormGroupDirective),
};

@Directive({
  selector: '[libReactiveFormGroup]',
  providers: [reactiveFormGroupDirectiveProvider],
  exportAs: 'libReactiveFormGroup',
})
export class ReactiveFormGroupDirective extends ReactiveControlContainer implements OnInit {
  private type;

  private container;

  private registeredControls: { name: string; control: AbstractControl }[] = [];

  private isInitialized = false;

  constructor(
    private formBuilder: FormBuilder,
    private formGroup: FormGroupDirective,
    @Optional() @Host() @SkipSelf() private parent?: ReactiveControlContainer,
  ) {
    super();
  }

  @Input()
  set formArrayName(name: string) {
    this.type = FormArray;
    this.container = this.formBuilder.array([]);
    this.parent?.registerControl(name, this.container);
  }

  @Input()
  set formGroupName(name: string) {
    if (!this.isInitialized) {
      this.type = FormGroup;
      this.container = this.formBuilder.group({});
      this.parent?.registerControl(name, this.container);
    }
  }

  public ngOnInit(): void {
    this.isInitialized = true;
    this.addRegisteredFormControls();
  }

  public addControl(name: string, control: AbstractControl): void {
    if (this.type === FormArray) {
      this.container.push(control);
    } else if (this.type === FormGroup) {
      this.container.addControl(name, control);
    } else {
      this.formGroup?.control.addControl(name, control);
    }
  }

  public registerControl(name: string, control: AbstractControl): void {
    if (this.isInitialized) {
      this.addControl(name, control);
    } else {
      this.registeredControls.push({ name, control });
    }
  }

  public removeControl(formGroup: FormGroup, name: string): void {
    formGroup.removeControl(name);
  }

  private addRegisteredFormControls(): void {
    this.registeredControls?.forEach(({ name, control }) => {
      this.addControl(name, control);
    });
  }
}
