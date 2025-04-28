import { Component, Input, OnDestroy, Optional, Self, ElementRef, HostBinding } from '@angular/core';
import { ControlValueAccessor, NgControl, FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { MatFormFieldControl } from '@angular/material/form-field';
import { Subject } from 'rxjs';
import { FocusMonitor } from '@angular/cdk/a11y';
import { coerceBooleanProperty } from '@angular/cdk/coercion';
import { ErrorStateMatcher } from '@angular/material/core';
import { v4 as uuid } from 'uuid';

export interface FormControlBaseClassFactoryArgument<T> {
  selector: string;
  valueTransformer?: (val) => T;
}

export function CustomFormControlBaseClassComponentFactory<T>(arg: FormControlBaseClassFactoryArgument<T>) {
  const { selector, valueTransformer } = arg;
  let nextId = 0;

  @Component({
    template: '',
    providers: [{ provide: MatFormFieldControl, useExisting: CustomFormControlBaseClassComponent }],
    host: { 'hostID': uuid() }

  })
  abstract class CustomFormControlBaseClassComponent
    implements ControlValueAccessor, MatFormFieldControl<T>, OnDestroy
  {
    static nextId = nextId;

    // FormFieldControl fields
    focused = false;

    errorState = false;

    stateChanges = new Subject<void>();

    describedBy = '';

    selector = selector;

    errorMatcher: ErrorStateMatcher = null;

    protected controlTag: 'input' | 'button' | 'textarea' = 'input';

    set val(value) {
      this._value = valueTransformer ? valueTransformer(value) : value;
      this.onChanged(this._value);
      this.onTouched();
      this.stateChanges.next();
    }

    get val() {
      return this._value;
    }

    // FormFieldControl getters fields
    abstract get empty(): boolean;

    get shouldLabelFloat() {
      return this.focused || !this.empty;
    }

    protected _value: T;

    protected _placeholder: string;

    protected _required = null;

    @HostBinding() id = `${selector}-${nextId}`;

    // FormFieldControl input fields
    disabled: boolean;

    @Input()
    get value(): T {
      return valueTransformer ? valueTransformer(this._value) : this._value;
    }

    set value(val) {
      this._value = valueTransformer ? valueTransformer(val) : val;
    }

    get required(): boolean {
      return this._required;
    }

    set required(value: boolean) {
      this._required = coerceBooleanProperty(value);
      this.stateChanges.next();
    }

    @Input()
    get placeholder() {
      return this._placeholder;
    }

    set placeholder(plh) {
      this._placeholder = plh;
      this.stateChanges.next();
    }

    // eslint-disable-next-line @typescript-eslint/no-empty-function
    onTouched: () => void = () => {};

    // eslint-disable-next-line @typescript-eslint/no-empty-function
    onChanged: (_) => void = () => {};

    // FormFieldControl methods
    writeValue(val) {
      this._value = val;
    }

    setDisabledState(isDisabled: boolean): void {
      this.disabled = isDisabled;
    }

    setDescribedByIds(ids: string[]) {
      this.describedBy = ids.join(' ');
    }

    onContainerClick(event: MouseEvent) {
      if ((event.target as Element).tagName.toLowerCase() !== this.controlTag) {
        this._elementRef.nativeElement.querySelector(this.controlTag)?.focus();
      }
    }

    // Value accessor methods
    registerOnChange(fn) {
      this.onChanged = fn;
    }

    registerOnTouched(fn) {
      this.onTouched = fn;
    }

    protected getErrorMatcher() {
      return {
        isErrorState: (
          localControl: FormControl | null,
          form: FormGroupDirective | NgForm | null,
        ): boolean => {
          const control = this.ngControl?.control ? this.ngControl.control : localControl;

          return !!(control?.invalid && (control.dirty || control.touched || form?.submitted));
        },
      };
    }

    constructor(
      protected _focusMonitor: FocusMonitor,
      protected _elementRef: ElementRef<HTMLElement>,
      @Optional() @Self() public ngControl: NgControl,
    ) {
      nextId += 1;

      _focusMonitor.monitor(_elementRef, true).subscribe((origin) => {
        this.focused = !!origin;
        this.stateChanges.next();
        if (!origin && this.empty) {
          this._value = null;
        }
      });

      if (this.ngControl != null) {
        this.ngControl.valueAccessor = this;
      }
      this.errorMatcher = this.getErrorMatcher();
    }

    ngOnDestroy() {
      this.stateChanges.complete();
      this._focusMonitor.stopMonitoring(this._elementRef);
    }
  }

  return CustomFormControlBaseClassComponent;
}
