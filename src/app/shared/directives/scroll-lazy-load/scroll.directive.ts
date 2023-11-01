import { Directive, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appLazyLoadScroll]',
})
export class LazyLoadScrollDirective {
  @Input() threshold = 200;

  @Output() loadLazy = new EventEmitter<void>();

  constructor(private el: ElementRef) {}

  @HostListener('scroll', ['$event'])
  onScroll(event: Event): void {
    const element = event.target as HTMLElement;
    if (element.scrollHeight - element.clientHeight - element.scrollTop <= this.threshold) {
      this.loadLazy.emit();
    }
  }
}
