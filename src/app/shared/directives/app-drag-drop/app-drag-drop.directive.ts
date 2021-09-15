import { Directive, Output, EventEmitter, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[doAppDragDrop]',
})
export class AppDragDropDirective {
  @Output() fileDropped = new EventEmitter<DragEvent>();

  @HostBinding('style.background-color') private background = '#f5fcff';

  @HostBinding('style.opacity') private opacity = '1';

  @HostListener('dragover', ['$event']) onDragOver(evt: Event): void {
    evt.preventDefault();
    evt.stopPropagation();
    this.background = '#9ecbec';
    this.opacity = '0.8';
  }

  @HostListener('dragleave', ['$event']) onDragLeave(evt: Event): void {
    evt.preventDefault();
    evt.stopPropagation();
    this.background = '#f5fcff';
    this.opacity = '1';
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  @HostListener('drop', ['$event']) ondrop(evt): void {
    evt.preventDefault();
    evt.stopPropagation();
    this.background = '#f5fcff';
    this.opacity = '1';
    this.fileDropped.emit(evt);
  }
}
