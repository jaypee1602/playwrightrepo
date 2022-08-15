import { Directive, HostListener, ElementRef, Input, Output, EventEmitter } from '@angular/core';

@Directive({
  selector: '[status]',
})
export class SelectableDirective {
  private el: HTMLElement;

  @Input() status: string;
}
