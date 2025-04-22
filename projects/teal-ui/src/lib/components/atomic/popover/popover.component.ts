import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostBinding, HostListener, inject, Input, Output, TemplateRef } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const popover = cva([
  'tealui-popover',
  'tw-block tw-relative tw-w-min tw-h-min',
], {
  variants: {
    open: {
      true: ['open']
    },
  },
  defaultVariants: {
  },
});

const popoverPanel = cva([
  'tealui-popover-panel',
  'tw-block tw-absolute tw-z-[500] tw-w-screen tw-transform tw-px-4 sm:tw-px-0 tw-opacity-100',
], {
  variants: {
    orientation: {
      'left-top': ['tw-left-1/2 tw-top-full tw-mt-1'],
      'left-bottom': ['tw-left-1/2 tw-bottom-0 tw-mb-1'],
      'right-top': ['tw-right-1/2 tw-top-full tw-mt-1'],
      'right-bottom': ['tw-right-1/2 tw-bottom-0 tw-mb-1'],
    },
  },
  defaultVariants: {
    orientation: 'left-top',
  },
});

const popoverContent = cva([
  'tealui-popover-conent',
  'tw-overflow-x-hidden tw-overflow-y-auto tw-rounded-lg tw-shadow tw-ring-1 tw-ring-black/5 tw-p-2',
], {
  variants: {
    width: {
      'xxs': ['tw-max-w-44'],
      'xs': ['tw-max-w-56'],
      'sm': ['tw-max-w-64'],
      'md': ['tw-max-w-72'],
      'lg': ['tw-max-w-80'],
      'xl': ['tw-max-w-96'],
      '2xl': ['tw-max-w-2xl'],
      '3xl': ['tw-max-w-3xl'],
    },
    height: {
      'xxs': ['tw-max-h-44'],
      'xs': ['tw-max-h-56'],
      'sm': ['tw-max-h-64'],
      'md': ['tw-max-h-72'],
      'lg': ['tw-max-h-80'],
      'xl': ['tw-max-h-96'],
      '2xl': ['tw-max-h-2xl'],
      '3xl': ['tw-max-h-3xl'],
    }
  },
  defaultVariants: {
    width: 'xs',
    height: 'md',
  },
});

export type PopoverPanelProps = VariantProps<typeof popoverPanel> & VariantProps<typeof popoverContent>;

/**
 * TealUIPopoverComponent is a component that displays a popover when the trigger element is clicked.
 * It can be used to display additional information or actions related to the trigger element.
 * It also can be used to display a menu or a list of options.
 */
@Component({
  selector: 'tealui-popover',
  templateUrl: './popover.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class TealUIPopoverComponent {

  private elementRef = inject(ElementRef);

  // Generate a unique ID for the popover
  id = `:${Math.random().toString(36).substring(2, 9)}:`;
  triggerID: string = `tealui-popover-trigger-${this.id}`;
  panelID: string = `tealui-popover-panel-${this.id}`;

  /**
   * The trigger element that will open the popover when clicked.
   */
  @Input() trigger: TemplateRef<any>;

  /**
   * The content of the popover.
   */
  @Input() orientation?: PopoverPanelProps["orientation"];

  /**
   * The width of the popover panel.
   */
  @Input() width?: PopoverPanelProps["width"];

  /**
 * The height of the popover panel.
 */
  @Input() height?: PopoverPanelProps["height"];

  /**
   * 
   */
  @Output() onClose = new EventEmitter();


  // is the popover open
  open: boolean = false;

  // the panel´s corner facing to the trigger
  triggerOrientation: PopoverPanelProps["orientation"] = "left-top";

  /**
   * Toggle the popover visibility
   * @param e {PointerEvent} - The click event
   */
  togglePopover(e?: PointerEvent): void {
    e?.preventDefault();
    e?.stopPropagation();

    if (this.open) {
      this.closePopover();
    } else {
      this.openPopover(e);
    }
  }

  /**
   * Close the popover
   */
  closePopover(): void {
    this.onClose.emit();
    this.open = false;
  }

  /**
   * Open the popover and set the orientation based on the click position
   * @param e {PointerEvent} - The click event
   */
  openPopover(e?: PointerEvent): void {

    if (this.orientation) {
      this.triggerOrientation = this.orientation;
    } else if (e) {

      this.trigger.elementRef.nativeElement.posi

      // const clickPositionX = e.clientX / window.innerWidth;
      // const clickPositionY = e.clientY / window.innerHeight;

      // if (clickPositionX > 0.5 && clickPositionY > 0.5) {
      //   this.triggerOrientation = "right-bottom";
      // } else if (clickPositionX > 0.5 && clickPositionY < 0.5) {
      //   this.triggerOrientation = "right-top";
      // } else if (clickPositionX < 0.5 && clickPositionY > 0.5) {
      //   this.triggerOrientation = "left-bottom";
      // } else if (clickPositionX < 0.5 && clickPositionY < 0.5) {
      //   this.triggerOrientation = "left-top";
      // }
    }

    this.open = true;
  }

  @HostBinding("class")
  get classes(): string {
    return popover({
      open: this.open
    })
  }

  get panelClasses(): string {
    return popoverPanel({
      orientation: this.triggerOrientation,
    });
  }

  get panelContentClasses(): string {
    return popoverContent({
      height: this.height,
      width: this.width,
    });
  }

  @HostListener('document:mousedown', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const isOutsideClick = !this.elementRef.nativeElement.contains(event.target);

    // close the panel if the user clicks outside of the panel and the panel is visible
    if (isOutsideClick && this.open) {
      this.closePopover();
    }
  }
}
