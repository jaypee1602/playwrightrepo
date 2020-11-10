import {Directive, ElementRef, HostListener, Input} from '@angular/core';

@Directive({
  selector: '[doCommaToDecimal]'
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
    'Paste'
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

  constructor(public el: ElementRef) {
    this.inputElement = el.nativeElement;
  }

  @HostListener('keypress', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (
      this.navigationKeys.indexOf(e.key) > -1 || // Allow: navigation keys: backspace, delete, arrows etc.
      (e.key === 'a' && e.ctrlKey === true) || // Allow: Ctrl+A
      (e.key === 'c' && e.ctrlKey === true) || // Allow: Ctrl+C
      (e.key === 'v' && e.ctrlKey === true) || // Allow: Ctrl+V
      (e.key === 'x' && e.ctrlKey === true) || // Allow: Ctrl+X
      (e.key === 'a' && e.metaKey === true) || // Allow: Cmd+A (Mac)
      (e.key === 'c' && e.metaKey === true) || // Allow: Cmd+C (Mac)
      (e.key === 'v' && e.metaKey === true) || // Allow: Cmd+V (Mac)
      (e.key === 'x' && e.metaKey === true)    // Allow: Cmd+X (Mac)
    ) {
      // let it happen, don't do anything
      return;
    }

    // Ensure that it is a number (or negative number) and stop the keypress
    if (this._allowNegativeNumbers) {
      if (e.key === ' ' || isNaN(Number(e.key)) && !(e.key === '-' && this.inputElement.value === '')) {
        e.preventDefault();
      }
    } else {
      if (e.key === ' ' || isNaN(Number(e.key))) {
        e.preventDefault();
      }
    }

    this.countDecimal();
    this.isPressed = this.inputElement.value.includes('.');
    if (this.decimal && (e.key === ',' || e.key === '.') && this.isPointInsertPossible()) {
      const value = this.inputElement.value;
      if (value && !this.isAllValueSelected()) {
        // inserting text with 'execCommand' doesn't work in Firefox
        if (document.execCommand('insertText')) {
          document.execCommand('insertText', false, '.');
        } else {
          if (!this.isPressed) {
            const selectionStart = this.inputElement.selectionStart;
            const selectionEnd = this.inputElement.selectionEnd;
            this.inputElement.value = value.substr(0, selectionStart) + '.' + value.substr(selectionEnd);
            this.inputElement.setSelectionRange(selectionStart + 1, selectionStart + 1);
          }
          this.isPressed = true;
        }
      }
    } else if (!this.decimal && this.inputElement.value === '0' && !isNaN(Number(e.key))) {
      this.inputElement.value = '';
    }
  }

  @HostListener('keyup')
  onKeyUp() {
    if (!this.decimal) {
      return;
    } else {
      this.countDecimal();
    }
  }

  countDecimal() {
    this.decimalCounter = this.inputElement.value.split('.').length - 1;
  }

  @HostListener('paste', ['$event'])
  onPaste(event) {
    const pastedInput: string = event.clipboardData.getData('text/plain');
    let pasted = false;
    if (this.isValidDecimal(pastedInput) && this.isPointInsertPossible()) {
      pasted = document.execCommand(
        'insertText',
        false,
        pastedInput.replace(/[,]/g, '.').replace(this.replaceRegExpDots, '')
      );
    } else {
      pasted = document.execCommand(
        'insertText',
        false,
        pastedInput.replace(this.replaceRegExp, '')
      );
    }
    if (pasted) {
      event.preventDefault();
    } else {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(pastedInput);
        document.execCommand('paste');
      }
    }
  }

  @HostListener('blur')
  onBlur() {
    const val = this.inputElement.value;
    if (/^.*[.]$/g.test(val)) {
      this.inputElement.value = val.replace(/[.]/g, '');
    }
  }

  @HostListener('drop', ['$event'])
  onDrop(event) {
    const textData = event.dataTransfer.getData('text');
    this.inputElement.focus();

    let pasted = false;
    if (this.isValidDecimal(textData) && this.isPointInsertPossible()) {
      pasted = document.execCommand(
        'insertText',
        false,
        textData.replace(/[,]/g, '.').replace(this.replaceRegExpDots, '')
      );
    } else {
      pasted = document.execCommand(
        'insertText',
        false,
        textData.replace(this.replaceRegExp, '')
      );
    }
    if (pasted) {
      event.preventDefault();
    } else {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(textData);
        document.execCommand('paste');
      }
    }
    this.onKeyUp();
  }

  isValidDecimal(val: string): boolean {
    return val.replace(/[,]/g, '.').split('.').length <= 2;
  }

  private isPointInsertPossible(): boolean {
    return (this.decimalCounter < 1 || this.isSelectionContainsDot());
  }

  private isSelectionContainsDot(): boolean {
    const value = this.inputElement.value;
    if (!value) {
      return false;
    }
    const selectionStart = this.inputElement.selectionStart;
    const selectionEnd = this.inputElement.selectionEnd;
    return value.substr(selectionStart, selectionEnd).includes('.');
  }

  private isAllValueSelected(): boolean {
    const value = this.inputElement.value;
    if (!value) {
      return false;
    }
    const selectionStart = this.inputElement.selectionStart;
    const selectionEnd = this.inputElement.selectionEnd;
    return value.substr(selectionStart, selectionEnd).length === value.length;
  }
}
