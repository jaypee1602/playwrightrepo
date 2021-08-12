import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import * as textMask from 'vanilla-text-mask';

@Directive({
  selector: '[doMaskDate]',
})
export class MaskDateDirective implements OnInit, OnDestroy {
  mask = [/\d/, /\d/, '.', /\d/, /\d/, '.', /\d/, /\d/, /\d/, /\d/]; // dd/mm/yyyy

  maskedInputController;

  @Input() set noDays(noDays: boolean) {
    if (noDays) {
      this.mask = [/\d/, /\d/, '.', /\d/, /\d/, /\d/, /\d/]; // mm/yyyy
      this.setMask();
    }
  }

  constructor(private element: ElementRef) {}

  ngOnInit(): void {
    this.setMask();
  }

  setMask(): void {
    this.maskedInputController = textMask.maskInput({
      inputElement: this.element.nativeElement,
      mask: this.mask,
    });
  }

  ngOnDestroy(): void {
    this.maskedInputController.destroy();
  }
}
