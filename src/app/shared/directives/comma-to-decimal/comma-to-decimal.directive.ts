import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doCommaToDecimal]',
})
export class CommaToDecimalDirective {
  private decimalCounter = 0;

  private navigationKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'Escape',
    'Enter',
    'Home',
    'End',
    'ArrowLeft',
    'ArrowRight',
    'Clear',
    'Copy',
    'Paste',
  ];

  inputElement: HTMLInputElement;

  _allowNegativeNumbers: boolean;

  isPressed = false;

  replaceRegExpDots: RegExp;

  replaceRegExp: RegExp;

  @Input() decimal = false;

  @Input() set allowNegativeNumbers(allowNegativeNumbers: boolean) {
    this._allowNegativeNumbers = allowNegativeNumbers;
    this.replaceRegExpDots = allowNegativeNumbers ? /(?!^-)[^0-9.]/g : /[^0-9.]/g;
    this.replaceRegExp = allowNegativeNumbers ? /(?!^-)[^0-9]/g : /[^0-9]/g;
  }

  constructor(public el: ElementRef, private ngControl: NgControl) {
    this.inputElement = el.nativeElement;
  }

  @HostListener('keypress', ['$event']) onKeyDown(e: KeyboardEvent): void {
    if (
      this.navigationKeys.indexOf(e.key) > -1 || // Allow: navigation keys: backspace, delete, arrows etc.
      (e.key === 'a' && e.ctrlKey === true) || // Allow: Ctrl+A
      (e.key === 'c' && e.ctrlKey === true) || // Allow: Ctrl+C
      (e.key === 'v' && e.ctrlKey === true) || // Allow: Ctrl+V
      (e.key === 'x' && e.ctrlKey === true) || // Allow: Ctrl+X
      (e.key === 'a' && e.metaKey === true) || // Allow: Cmd+A (Mac)
      (e.key === 'c' && e.metaKey === true) || // Allow: Cmd+C (Mac)
      (e.key === 'v' && e.metaKey === true) || // Allow: Cmd+V (Mac)
      (e.key === 'x' && e.metaKey === true) // Allow: Cmd+X (Mac)
    ) {
      // let it happen, don't do anything
      return;
    }

    const isNegativeAllowed = this._allowNegativeNumbers;
    const isSpaceKey = (e.key === ' ');

    if (isNegativeAllowed) {
      if (isSpaceKey || (isNaN(Number(e.key)) && !(e.key === '-' && this.inputElement.value === ''))) {
        e.preventDefault();
      }
    } else if (isSpaceKey || isNaN(Number(e.key))) {
      e.preventDefault();
    }

    this.countDecimal();
    this.isPressed = this.inputElement.value.includes('.');

    if (this.decimal && (e.key === ',' || e.key === '.') && this.isPointInsertPossible()) {
      const { value } = this.inputElement;

      if (value && !this.isAllValueSelected()) {
        // inserting text with 'execCommand' doesn't work in Firefox
        if (document.execCommand && document.execCommand('insertText')) {
          document.execCommand('insertText', false, '.');
        } else {
          if (!this.isPressed) {
            const { selectionStart } = this.inputElement;
            const { selectionEnd } = this.inputElement;
            this.inputElement.value = `${value.substr(0, selectionStart)}.${value.substr(selectionEnd)}`;
            this.inputElement.setSelectionRange(selectionStart + 1, selectionStart + 1);
          }
          this.isPressed = true;
        }
      }
    } else if (!this.decimal && this.inputElement.value === '0' && !isNaN(Number(e.key))) {
      this.inputElement.value = '';
    }
  }

  @HostListener('keyup') onKeyUp(): void {
    if (this.decimal) {
      this.countDecimal();
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  @HostListener('paste', ['$event']) onPaste(event): void {
    const pastedInput = event.clipboardData.getData('text/plain');
    this.handleInputReplacing(pastedInput, event);
  }

  @HostListener('blur') onBlur(): void {
    const val = this.inputElement.value;
    if (/^.*[.]$/g.test(val)) {
      this.inputElement.value = val.replace(/[.]/g, '');
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  @HostListener('drop', ['$event']) onDrop(event): void {
    const textData = event.dataTransfer.getData('text');
    this.inputElement.focus();
    this.handleInputReplacing(textData, event);
    this.onKeyUp();
  }

  private countDecimal() {
    this.decimalCounter = this.inputElement.value.split('.').length - 1;
  }

  private isValidDecimal(val: string): boolean {
    return val.replace(/[,]/g, '.').split('.').length <= 2;
  }

  private isPointInsertPossible(): boolean {
    return this.decimalCounter < 1 || this.isSelectionContainsDot();
  }

  private isSelectionContainsDot(): boolean {
    const { value } = this.inputElement;
    if (!value) {
      return false;
    }
    const { selectionStart } = this.inputElement;
    const { selectionEnd } = this.inputElement;
    return value.substr(selectionStart, selectionEnd).includes('.');
  }

  private isAllValueSelected(): boolean {
    const { value } = this.inputElement;
    if (!value) {
      return false;
    }
    const { selectionStart } = this.inputElement;
    const { selectionEnd } = this.inputElement;
    return value.substr(selectionStart, selectionEnd).length === value.length;
  }

  private handleInputReplacing(inputData: string, event) {
    let pasted = false;
    if (this.isValidDecimal(inputData) && this.isPointInsertPossible()) {
      const replacedInput = inputData.replace(/[,]/g, '.').replace(this.replaceRegExpDots, '');
      if (document.execCommand('insertText')) {
        pasted = document.execCommand('insertText', false, replacedInput);
      } else {
        pasted = true;
        this.ngControl.control.setValue(replacedInput);
      }
    } else {
      const replacedInput = inputData.replace(this.replaceRegExp, '');
      if (document.execCommand('insertText')) {
        pasted = document.execCommand('insertText', false, replacedInput);
      } else {
        pasted = true;
        this.ngControl.control.setValue(replacedInput);
      }
    }
    if (pasted) {
      event.preventDefault();
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(inputData);
      document.execCommand('paste');
    }
  }
}
