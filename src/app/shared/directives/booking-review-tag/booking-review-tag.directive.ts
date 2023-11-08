import { Directive, ElementRef, HostBinding, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[reviewTag]',
  exportAs: 'reviewTag',
})
export class BookingReviewTagDirective implements OnChanges {
  statuses = {
    CREATED: {
      color: '#FFAC80',
      label: 'zu reviewen',
    },
    REVIEWED: {
      color: '#8FCCB9',
      label: 'reviewed',
    },
    EXPORTED: {
      color: '#80A8FF',
      label: 'exported',
    },
  };

  @Input() public reviewTag: string;

  @Input() public isFullSize: boolean;

  @HostBinding('style.background') background;

  constructor(private elementRef: ElementRef) {}

  public ngOnChanges(changes: SimpleChanges): void {
    this.background = this.generateReviewTag(changes?.reviewTag?.currentValue)?.color;
    if (this.isFullSize) {
      this.elementRef.nativeElement.innerHTML = this.generateReviewTag(this.reviewTag).label;
    }
  }

  public generateReviewTag(status: string): { color: string; label: string } {
    return this.statuses[status];
  }
}
