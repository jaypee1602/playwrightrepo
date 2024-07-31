import { Directive, ElementRef, HostBinding, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Directive({
  selector: '[reviewTag]',
  exportAs: 'reviewTag',
})
export class BookingReviewTagDirective implements OnChanges {
  statuses = {
    CREATED: {
      color: '#FFAC80',
      label: this.translateService.instant('views.bookingReview.tags.toReview'),
    },
    REVIEWED: {
      color: '#8FCCB9',
      label: this.translateService.instant('views.bookingReview.tags.reviewed'),
    },
    EXPORTED: {
      color: '#80A8FF',
      label: this.translateService.instant('views.bookingReview.tags.exported'),
    },
  };

  @Input() public reviewTag: string;

  @Input() public isFullSize: boolean;

  @HostBinding('style.background') background;

  constructor(
    private elementRef: ElementRef,
    private translateService: TranslateService,
  ) {}

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.reviewTag?.currentValue) {
      this.background = this.generateReviewTag(changes.reviewTag.currentValue)?.color;
    }
    if (this.isFullSize) {
      this.elementRef.nativeElement.innerHTML = this.generateReviewTag(this.reviewTag)?.label;
    }
  }

  public generateReviewTag(status: string): { color: string; label: string } {
    return this.statuses[status];
  }
}
