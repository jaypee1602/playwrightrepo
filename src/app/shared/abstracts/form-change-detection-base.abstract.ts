import { FormService } from '@app/shared/services/local';
import { map } from 'rxjs/operators';
import { FormGroup } from '@angular/forms';
import { Subscription, BehaviorSubject } from 'rxjs';

export abstract class FormChangeDetectorBase<T> {
  formGroup: FormGroup;

  protected initialValue: T = null;

  private valueHash: number = null;

  private subscription: Subscription = new Subscription();

  isChanged: boolean = null;

  isDisabled = false;

  isValid: boolean = null;

  value$ = new BehaviorSubject<Partial<T>>(null);

  get value(): Partial<T> {
    return this.value$.getValue();
  }

  // should provide initial form value
  abstract createInitialForm(): FormGroup;

  // should patch or set data of type T to local form instance
  abstract setFormValue(value: T): void;

  constructor(public formService: FormService) {
    this.init();
  }

  protected init(): void {
    this.formGroup = this.createInitialForm();
    this.subscription.add(
      this.formGroup.valueChanges
        .pipe(map((value) => this.mapFormValue(value)))
        .subscribe((value: Partial<T>) => this.onChange(value)),
    );
  }

  protected checkValidity(): boolean {
    return !this.formGroup.invalid;
  }

  // could be redefined to transform value before it get to onChange method
  protected mapFormValue(value: Partial<T>): Partial<T> {
    return value as Partial<T>;
  }

  // could be redefined if T is other than Object type. For Example, for the Arrays or primitives
  protected extendInitialValue(value: Partial<T>): Partial<T> {
    return { ...this.initialValue, value };
  }

  protected onChange(value: Partial<T>): void {
    this.checkIsChanged();
    this.isValid = this.checkValidity();

    this.value$.next(value);
    this.afterChanges(value);
  }

  protected extractMergedValue(): Partial<T> {
    return this.extendInitialValue(this.formGroup.getRawValue());
  }

  private checkIsChanged() {
    this.isChanged = this.valueHash !== this.createValueHash(this.formGroup.getRawValue());
  }

  private setDisabled(disabled: boolean) {
    this.isDisabled = disabled;
    if (disabled) {
      this.formGroup?.disable();
    } else {
      this.formGroup?.enable();
    }
  }

  protected setValue(key: string, value: unknown): void {
    this.formGroup.patchValue({ [key]: value });
  }

  protected createValueHash(value: string): number {
    return this.formService.createValueHash(value);
  }

  protected storeFormHash(): void {
    this.valueHash = this.createValueHash(this.formGroup.getRawValue());
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
  protected afterChanges(value: any): void {
    // lifecycle method that could be redefined by class children.
    // It fires after changes was stored, checked, and form validated
    // It's a best place to fire onChange event if needed
  }

  patchValue(value: Record<string, unknown>): void {
    this.formGroup.patchValue(value);
    this.storeFormHash();
  }

  disable(): void {
    this.setDisabled(true);
  }

  enable(): void {
    this.setDisabled(false);
  }

  validate(): void {
    // we need to reset the fields first to ensure it would be highlighted
    this.formService.resetAllEmptyFormFields(this.formGroup);
    this.formService.validateAllFormFields(this.formGroup);
  }

  // if nothing is passed as a name array, then we should clean validation for all fields
  clearValidators(namesArray?: string[]): void {
    if (namesArray?.length) {
      namesArray.forEach((name) => {
        this.formGroup.get(name)?.clearValidators();
      });
    } else {
      this.formGroup.clearValidators();
    }
  }

  setInitialValue(value: T): void {
    this.reset();
    this.initialValue = value;
    this.resetChangeDetection();
  }

  resetChangeDetection(): void {
    if (this.initialValue) {
      this.setFormValue(this.initialValue);
    }
    this.storeFormHash();
    this.isChanged = false;
  }

  reset(): void {
    this.formGroup.reset({ emitEvent: false });
    this.value$.next(null);
    this.initialValue = null;
    this.valueHash = null;
    this.isValid = null;
    this.isChanged = null;
  }

  // all child classes should explicitly call this destructor method
  destroy(): void {
    this.subscription.unsubscribe();
    this.value$.unsubscribe();
  }
}
