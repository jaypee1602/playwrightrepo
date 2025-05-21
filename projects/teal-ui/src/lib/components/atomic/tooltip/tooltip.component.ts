import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  Input,
} from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const tooltip = cva(['tealui-tooltip', 'tw-relative'], {
  variants: {
    open: {
      true: ['open'],
    },
  },
  defaultVariants: {},
});

const tooltipPanel = cva(
  [
    'tealui-tooltip-panel',
    'tw-absolute tw-z-50 tw-w-screen tw-max-w-sm tw-transform tw-px-4 sm:tw-px-0 lg:tw-max-w-56 tw-opacity-100',
  ],
  {
    variants: {
      orientation: {
        'left-top': ['tw-left-1/2 tw-top-0 tw-mt-1 tw-translate-y-full'],
        'left-bottom': ['tw-left-1/2 tw-bottom-0 tw-mb-1 -tw-translate-y-full'],
        'right-top': ['tw-right-1/2 tw-top-0 tw-mt-1 tw-translate-y-full'],
        'right-bottom': ['tw-right-1/2 tw-bottom-0 tw-mb-1 -tw-translate-y-full'],
      },
    },
    defaultVariants: {
      orientation: 'left-top',
    },
  },
);

export type TooltipPanelProps = VariantProps<typeof tooltipPanel>;

/**
 * TealUITooltipComponent is a component that displays a tooltip when the trigger element is clicked.
 * It can be used to display additional information or actions related to the trigger element.
 * It also can be used to display a menu or a list of options.
 */
@Component({
  selector: 'tealui-tooltip',
  templateUrl: './tooltip.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class TealUITooltipComponent {
  private elementRef = inject(ElementRef);

  // Generate a unique ID for the tooltip
  id = `:${Math.random().toString(36).substring(2, 9)}:`;
  triggerID = `tealui-tooltip-trigger-${this.id}`;
  panelID = `tealui-tooltip-panel-${this.id}`;

  /**
   * The text to be displayed in the tooltip.
   */
  @Input() tooltip: string;

  /**
   * The content of the tooltip.
   */
  @Input() orientation?: TooltipPanelProps['orientation'];

  // is the tooltip open
  open = false;

  // the panel´s corner facing to the trigger
  triggerOrientation: TooltipPanelProps['orientation'] = 'left-top';

  protected onHover(e): void {
    this.openTooltip(e);
  }

  protected onLeave(): void {
    this.closeTooltip();
  }

  /**
   * Close the tooltip
   */
  closeTooltip(): void {
    this.open = false;
  }

  /**
   * Open the tooltip and set the orientation based on the click position
   * @param e {PointerEvent} - The click event
   */
  openTooltip(e?: PointerEvent): void {
    if (this.orientation) {
      this.triggerOrientation = this.orientation;
    } else if (e) {
      const clickPositionX = e.clientX / window.innerWidth;
      const clickPositionY = e.clientY / window.innerHeight;

      if (clickPositionX > 0.5 && clickPositionY > 0.5) {
        this.triggerOrientation = 'right-bottom';
      } else if (clickPositionX > 0.5 && clickPositionY < 0.5) {
        this.triggerOrientation = 'right-top';
      } else if (clickPositionX < 0.5 && clickPositionY > 0.5) {
        this.triggerOrientation = 'left-bottom';
      } else if (clickPositionX < 0.5 && clickPositionY < 0.5) {
        this.triggerOrientation = 'left-top';
      }
    }

    this.open = true;
  }

  @HostBinding('class')
  get classes(): string {
    return tooltip({
      open: this.open,
    });
  }

  get panelClasses(): string {
    return tooltipPanel({
      orientation: this.triggerOrientation,
    });
  }

  @HostListener('document:mousedown', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const isOutsideClick = !this.elementRef.nativeElement.contains(event.target);

    // close the panel if the user clicks outside of the panel and the panel is visible
    if (isOutsideClick && this.open) {
      this.closeTooltip();
    }
  }
}
