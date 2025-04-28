import { Overlay, OverlayConfig, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewChild,
  ViewContainerRef,
  ElementRef,
  Type,
  Injector,
} from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';
import { normalizeClassInput } from '../../../services/modal/utils';

const popoverContent = cva([
  'tealui-popover-content',
  'tw-absolute tw-bg-white tw-overflow-x-hidden tw-overflow-y-auto tw-rounded-lg tw-shadow tw-ring-1 tw-ring-black/5 tw-p-2',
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
    width: 'sm',
    height: 'md',
  },
});

export type PopoverPanelProps = VariantProps<typeof popoverContent>;

@Component({
  selector: 'tealui-popover',
  standalone: true,
  template: `
    <div #trigger class="popover-trigger" (click)="togglePopover($event)">
      <ng-content></ng-content>
    </div>
  `,
})
export class TealUIPopoverComponent<T> implements AfterViewInit, OnDestroy {
  @Input() contentClass!: Type<any>; // The class of the content to render
  @Input() contentData?: T; // Data to pass to the content class
  @Output() close = new EventEmitter<any>(); // Emits the value when the popover closes

  @ViewChild('trigger', { static: true }) trigger!: ElementRef;

  private overlayRef!: OverlayRef;
  private componentRef;

  constructor(private overlay: Overlay, private viewContainerRef: ViewContainerRef) { }

  ngAfterViewInit(): void {
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.trigger)
      .withFlexibleDimensions(false)
      .withPositions([
        {
          originX: 'center',
          originY: 'bottom',
          overlayX: 'center',
          overlayY: 'top',
          offsetY: 8,
          offsetX: 8,
        },
        {
          originX: 'center',
          originY: 'bottom',
          overlayX: 'center',
          overlayY: 'top',
          offsetY: 8,
          offsetX: 8,
        },
      ]);

    const overlayConfig = new OverlayConfig({
      hasBackdrop: true,
      backdropClass: ['tw-fixed', 'tw-inset-0', 'tw-bg-transparent', 'tw-opacity-100'],
      panelClass: normalizeClassInput(popoverContent({})),
      positionStrategy,
    });

    this.overlayRef = this.overlay.create(overlayConfig);

    this.overlayRef.backdropClick().subscribe(() => this.closePopover());
  }

  togglePopover(event: Event): void {
    event.stopPropagation();
    if (this.overlayRef.hasAttached()) {
      this.closePopover();
    } else {
      this.openPopover();
    }
  }

  openPopover(): void {
    if (!this.contentClass) {
      throw new Error('Content class is required to open the popover.');
    }

    const injector = Injector.create({
      providers: [
        { provide: 'data', useValue: this.contentData },
        // { provide: 'value', useValue: this.value }
      ]
    });

    const portal = new ComponentPortal(this.contentClass, this.viewContainerRef, injector);
    this.componentRef = this.overlayRef.attach(portal);

    // Listen for a value when the popover closes
    if (this.componentRef.instance['onClose']) {
      this.componentRef.instance['onClose'].subscribe(() => {
        this.closePopover(true);
      });
    }
  }

  closePopover(emit = false): void {
    if (this.overlayRef.hasAttached()) {
      const value = this.componentRef.instance.data
      this.overlayRef.detach();
      if (emit) this.close.emit(value);
    }
  }

  ngOnDestroy(): void {
    this.overlayRef.dispose();
  }
}
