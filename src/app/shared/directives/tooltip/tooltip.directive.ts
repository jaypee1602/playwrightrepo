import {
  ApplicationRef,
  ComponentRef,
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnDestroy,
  ViewContainerRef,
} from '@angular/core';
import { TooltipComponent } from '@app/shared/components/tooltip/tooltip.component';
import { TooltipPosition } from '@app/shared/components/tooltip/tooltip.enums';

@Directive({
  selector: '[customTooltip]',
})
export class TooltipDirective implements OnDestroy {
  @Input() public customTooltip = '';

  @Input() public title? = '';

  @Input() public position?: TooltipPosition = TooltipPosition.ABOVE;

  @Input() public showDelay? = 0;

  @Input() public hideDelay? = 0;

  private componentRef: ComponentRef<TooltipComponent> | null = null;

  private showTimeout: number;

  private hideTimeout: number;

  private touchTimeout: number;

  constructor(
    private appRef: ApplicationRef,
    private elementRef: ElementRef,
    private viewContainerRef: ViewContainerRef,
  ) {}

  @HostListener('mouseenter')
  public onMouseEnter(): void {
    this.initializeTooltip();
  }

  @HostListener('mouseleave')
  public onMouseLeave(): void {
    this.setHideTooltipTimeout();
  }

  @HostListener('mousemove', ['$event'])
  public onMouseMove($event: MouseEvent): void {
    if (this.componentRef !== null && this.position === TooltipPosition.DYNAMIC) {
      this.componentRef.instance.left = $event.clientX;
      this.componentRef.instance.top = $event.clientY;
      this.componentRef.instance.tooltip = this.customTooltip;
      this.componentRef.instance.title = this.title;
    }
  }

  @HostListener('touchstart', ['$event'])
  public onTouchStart($event: TouchEvent): void {
    $event.preventDefault();
    window.clearTimeout(this.touchTimeout);
    this.touchTimeout = window.setTimeout(this.initializeTooltip.bind(this), 500);
  }

  @HostListener('touchend')
  public onTouchEnd(): void {
    window.clearTimeout(this.touchTimeout);
    this.setHideTooltipTimeout();
  }

  @HostListener('document:click', ['$event.target'])
  public onClick(target: string): void {
    const clickedInside = this.elementRef.nativeElement.contains(target);
    if (!clickedInside) {
      this.destroy();
    }
  }

  public ngOnDestroy(): void {
    this.destroy();
  }

  private initializeTooltip(): void {
    if (this.componentRef === null) {
      window.clearInterval(this.hideDelay);
      this.componentRef = this.viewContainerRef.createComponent(TooltipComponent);
      this.setTooltipComponentProperties();
      this.showTimeout = window.setTimeout(this.showTooltip.bind(this), this.showDelay);
    }
  }

  private setTooltipComponentProperties(): void {
    if (this.componentRef !== null) {
      this.componentRef.instance.tooltip = this.customTooltip;
      this.componentRef.instance.position = this.position;
      this.componentRef.instance.title = this.title;
      this.componentRef.instance.onClose = this.destroy.bind(this);

      const { left, right, top, bottom } = this.elementRef.nativeElement.getBoundingClientRect();

      switch (this.position) {
        case TooltipPosition.BELOW: {
          this.componentRef.instance.left = Math.round((right - left) / 2 + left);
          this.componentRef.instance.top = Math.round(bottom);
          break;
        }
        case TooltipPosition.ABOVE: {
          this.componentRef.instance.left = Math.round((right - left) / 2 + left);
          this.componentRef.instance.top = Math.round(top);
          break;
        }
        case TooltipPosition.RIGHT: {
          this.componentRef.instance.left = Math.round(right);
          this.componentRef.instance.top = Math.round(top + (bottom - top) / 2);
          break;
        }
        case TooltipPosition.LEFT: {
          this.componentRef.instance.left = Math.round(left);
          this.componentRef.instance.top = Math.round(top + (bottom - top) / 2);
          break;
        }
        default: {
          break;
        }
      }
    }
  }

  private showTooltip(): void {
    if (this.componentRef !== null) {
      this.componentRef.instance.visible = true;
    }
  }

  private setHideTooltipTimeout(): void {
    this.hideTimeout = window.setTimeout(this.destroy.bind(this), this.hideDelay);
  }

  private destroy(): void {
    if (this.componentRef !== null) {
      window.clearInterval(this.showTimeout);
      window.clearInterval(this.hideDelay);
      this.appRef.detachView(this.componentRef.hostView);
      this.componentRef.destroy();
      this.componentRef = null;
    }
  }
}
