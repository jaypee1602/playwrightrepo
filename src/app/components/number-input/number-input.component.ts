import {
  Component,
  Input,
  OnDestroy,
  Optional,
  Self,
  ElementRef,
  HostBinding,
} from '@angular/core';
import {
  ControlValueAccessor,
  NgControl,
  FormControl,
  FormGroupDirective,
  NgForm,
} from '@angular/forms';
import { MatFormFieldControl } from '@angular/material/form-field';
import { Subject } from 'rxjs';
import { FocusMonitor } from '@angular/cdk/a11y';
import { coerceBooleanProperty } from '@angular/cdk/coercion';
import { ErrorStateMatcher } from '@angular/material/core';

@Component({
  selector: 'do-number-input',
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss'],
  providers: [
    { provide: MatFormFieldControl, useExisting: NumberInputComponent },
  ],
})
export class NumberInputComponent
  implements ControlValueAccessor, MatFormFieldControl<number>, OnDestroy {
  static nextId = 0;

  // FormFieldControl fields
  focused = false;

  errorState = false;

  stateChanges = new Subject<void>();

  describedBy = '';

  controlType = 'number-input';

  errorMatcher: ErrorStateMatcher = null;

  set val(value) {
    this._value = value;
    this.onChanged(Number(value));
    this.onTouched();
    this.stateChanges.next();
  }

  get val() {
    return this._value;
  }

  // FormFieldControl getters fields
  get empty() {
    return (
      this._value === null ||
      isNaN(this.value) ||
      (!this.allowNegativeNumbers && !(this.value > -1))
    );
  }

  get shouldLabelFloat() {
    return this.focused || !this.empty;
  }

  private _value: number;

  private _placeholder: string;

  private _required = null;

  @HostBinding() id = `number-input-${NumberInputComponent.nextId++}`;

  @Input() label = '';

  @Input() decimal: boolean;

  @Input() allowNegativeNumbers: boolean;

  // FormFieldControl input fields
  @Input() disabled: boolean;

  @Input()
  get value(): number {
    return Number(this._value);
  }

  set value(val) {
    this._value = val;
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

  onTouched: () => void = () => {};

  onChanged: (_: any) => void = (_: any) => {};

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
    if ((event.target as Element).tagName.toLowerCase() !== 'input') {
      this._elementRef.nativeElement.querySelector('input')!.focus();
    }
  }

  // Value accessor methods
  registerOnChange(fn: any) {
    this.onChanged = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouched = fn;
  }

  private getErrorMatcher() {
    const isErrorState = (
      localControl: FormControl | null,
      form: FormGroupDirective | NgForm | null,
    ): boolean => {
      const isSubmitted = form && form.submitted;
      const control = this.ngControl ? this.ngControl.control : localControl;

      return !!(
        control &&
        control.invalid &&
        (control.dirty || control.touched || isSubmitted)
      );
    };

    return { isErrorState };
  }

  constructor(
    private _focusMonitor: FocusMonitor,
    private _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
  ) {
    _focusMonitor.monitor(_elementRef, true).subscribe((origin) => {
      this.focused = !!origin;
      this.stateChanges.next();
      if (!origin && !this._value && this._value !== 0) {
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
