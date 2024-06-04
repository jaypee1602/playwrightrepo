import { Directive, ElementRef, HostListener, Input, OnDestroy } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doCommaToDecimal]',
})
export class CommaToDecimalDirective implements OnDestroy {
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

  private setTimeOutRef = null;

  @Input() decimal = false;

  @Input() set allowNegativeNumbers(allowNegativeNumbers: boolean) {
    this._allowNegativeNumbers = allowNegativeNumbers;
    this.replaceRegExpDots = allowNegativeNumbers ? /(?!^-)[^0-9.]/g : /[^0-9.]/g;
    this.replaceRegExp = allowNegativeNumbers ? /(?!^-)[^0-9]/g : /[^0-9]/g;
  }

  constructor(
    public el: ElementRef,
    private ngControl: NgControl,
  ) {
    this.inputElement = el.nativeElement;
  }

  @HostListener('keypress', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (this.isNavigationKey(e) || this.isCtrlOrMetaKeyCombination(e)) {
      // Allow: navigation keys, Ctrl+A/C/V/X, Cmd+A/C/V/X (Mac)
      return;
    }

    const isNegativeAllowed = this._allowNegativeNumbers;
    if (isNegativeAllowed) {
      if ((e.key !== '-' && this.isSpaceOrNan(e)) || (e.key === '-' && this.inputElement.value?.length)) {
        if (e.key === '-' && this.inputElement.value?.charAt(0) !== '-') {
          this.inputElement.value = `'-'${this.inputElement.value?.replace(/-/g, '')}`;
        }

        e.preventDefault();
      }
    } else if (this.isSpaceOrNan(e)) {
      e.preventDefault();
    }

    this.countDecimal();
    this.isPressed = this.inputElement.value.includes('.');

    if (this.decimal && (e.key === ',' || e.key === '.') && this.isPointInsertPossible()) {
      this.inputInsertText();
    } else if (!this.decimal && this.inputElement.value === '0' && !isNaN(Number(e.key))) {
      this.inputElement.value = '';
    }
    if (this.inputElement.value.includes('-')) {
      this.setTimeOutRef = setTimeout(() => {
        this.inputElement.value = `'-'${this.inputElement.value?.replace(/-/g, '')}`;
      });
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

  private isSpaceOrNan(e: KeyboardEvent) {
    return e.key === ' ' || isNaN(Number(e.key));
  }

  private inputInsertText() {
    const { value } = this.inputElement;

    if (value && !this.isAllValueSelected()) {
      // Inserting text with 'execCommand' doesn't work in Firefox
      if (document?.execCommand('insertText')) {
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
  }

  private isNavigationKey(e: KeyboardEvent): boolean {
    const navigationKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    return navigationKeys.includes(e.key);
  }

  private isCtrlOrMetaKeyCombination(e: KeyboardEvent): boolean {
    return (e.key === 'a' || e.key === 'c' || e.key === 'v' || e.key === 'x') && (e.ctrlKey || e.metaKey);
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

  ngOnDestroy(): void {
    if (this.setTimeOutRef) {
      clearTimeout(this.setTimeOutRef);
    }
  }
}
