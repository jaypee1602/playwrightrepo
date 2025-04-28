import { AfterViewInit, Component } from '@angular/core';
import {
  AbstractControl,
  AsyncValidatorFn,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ValidatorFn,
} from '@angular/forms';
import { Subject } from 'rxjs';

export enum FormState {
  Created = 'created',
  ValidationAdded = 'validationAdded',
  Populated = 'populated',
  Submitted = 'submitted',
}

@Component({ template: '' })
export abstract class ReactiveFormComponent<T = { form: FormGroup }> implements AfterViewInit {
  public form: FormGroup;

  protected formStateSubject = new Subject<FormState>();

  public formStateObservable = this.formStateSubject.asObservable();

  protected CustomValidatorCheck = {
    hasValue: (controlPath) => {
      return () => this.form.get(controlPath).value;
    },
  };

  constructor(protected formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({});
  }

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  public onFormCreated() {}

  abstract onFormSubmit(event?): void;

  public ngAfterViewInit() {
    this._onFormCreated();
  }

  public isFormControl(formElem): formElem is FormControl {
    return formElem instanceof FormControl;
  }

  public isFormGroup(formElem): formElem is FormGroup {
    return formElem instanceof FormGroup;
  }

  public isFormArray(formElem): formElem is FormArray {
    return formElem instanceof FormArray;
  }

  protected addControlValidation(
    controlName: string,
    validator: ValidatorFn | ValidatorFn[],
    asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[],
  ) {
    const control = this.form.get(controlName);
    if (control) {
      this.addValidationsForSingleControl(control, validator, asyncValidator);
    }
  }

  protected addFormArrayValidation(
    controlName: string,
    validator: ValidatorFn | ValidatorFn[],
    asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[],
  ): void {
    const formArray = this.form.get(controlName);
    if (this.isFormArray(formArray)) {
      formArray.controls.forEach((subControl) =>
        this.addValidationsForSingleControl(subControl, validator, asyncValidator),
      );
    }
  }

  protected populateForm(data: T, emitEvent = true) {
    Object.keys(data).forEach((keyName) => {
      const datum = data[keyName];
      const control = this.form.get(keyName);

      if (this.isFormControl(control) || this.isFormGroup(control)) {
        control.patchValue(datum, { emitEvent });
      }
      if (this.isFormArray(control) && Array.isArray(datum)) {
        control.clear();
        datum.forEach((subDatum) => control.push(new FormControl(subDatum)));
      }
    });
    this.formStateSubject.next(FormState.Populated);
  }

  private addValidationsForSingleControl(
    control: AbstractControl,
    validator: ValidatorFn | ValidatorFn[],
    asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[],
  ): void {
    if (asyncValidator) control.setAsyncValidators(asyncValidator);
    control.setValidators(validator);
    this.formStateSubject.next(FormState.ValidationAdded);
    setTimeout(() => {
      control.updateValueAndValidity();
    }, 0);
  }

  private _onFormCreated() {
    this.formStateSubject.next(FormState.Created);
    this.onFormCreated();
  }
}
