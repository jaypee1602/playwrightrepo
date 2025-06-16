import { Overlay, OverlayConfig, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  InjectionToken,
  Injector,
  input,
  Input,
  model,
  OnDestroy,
  Type,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';
import { normalizeClassInput } from '../../../services/modal/utils';

const popoverContent = cva(
  [
    'tealui-popover-content',
    'tw-absolute tw-bg-white tw-overflow-x-hidden tw-overflow-y-auto tw-rounded-lg tw-shadow tw-ring-1 tw-ring-black/5 tw-p-2',
  ],
  {
    variants: {
      width: {
        auto: [''],
        xxs: ['tw-w-44'],
        xs: ['tw-w-56'],
        sm: ['tw-w-64'],
        md: ['tw-w-72'],
        lg: ['tw-w-80'],
        xl: ['tw-w-96'],
        '2xl': ['tw-w-2xl'],
        '3xl': ['tw-w-3xl'],
        full: ['tw-w-full'],
      },
      height: {
        xxs: ['tw-max-h-44'],
        xs: ['tw-max-h-56'],
        sm: ['tw-max-h-64'],
        md: ['tw-max-h-72'],
        lg: ['tw-max-h-80'],
        xl: ['tw-max-h-96'],
        '2xl': ['tw-max-h-2xl'],
        '3xl': ['tw-max-h-3xl'],
      },
    },
    defaultVariants: {
      width: 'auto',
      height: '3xl',
    },
  },
);

export type PopoverPanelProps = VariantProps<typeof popoverContent>;

export type ClosePopoverFunction = () => void;

export const POPOVER_DATA = new InjectionToken('POPOVER_DATA');
export interface PopoverData<T> {
  data: T;
  closePopover: ClosePopoverFunction;
}

@Component({
  selector: 'tealui-popover',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      #trigger
      class="popover-trigger tw-bg-inherit tw-h-full"
      tabindex="0"
      (click)="togglePopover($event)"
      (keypress.enter)="togglePopover($event)"
    >
      <ng-content></ng-content>
    </div>
  `,
  host: {
    class: 'tw-bg-inherit tw-h-full',
  },
})
export class TealUIPopoverComponent<T> implements AfterViewInit, OnDestroy {
  @ViewChild('trigger', { static: true }) trigger!: ElementRef;

  // Have to use Input() here to allow static analysis to work
  @Input() contentClass!: Type<unknown>; // The class of the content to render
  @Input() contentData?: T; // Data to pass to the content class

  open = model(false); // Whether the popover is open or not

  disabled = input(false); // Whether the popover is disabled or not
  width = input<PopoverPanelProps['width']>('sm');

  private overlayRef!: OverlayRef;
  private componentRef;

  constructor(
    private overlay: Overlay,
    private viewContainerRef: ViewContainerRef,
  ) {
    effect(() => {
      if (this.open()) {
        this._openPopover();
      } else {
        this._closePopover();
      }
    });
  }

  ngAfterViewInit(): void {
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.trigger)
      .withFlexibleDimensions(false)
      .withPositions([
        {
          originX: 'start',
          originY: 'bottom',
          overlayX: 'start',
          overlayY: 'top',
          offsetY: 8,
          offsetX: 0,
        },
        {
          originX: 'start',
          originY: 'bottom',
          overlayX: 'start',
          overlayY: 'top',
          offsetY: 8,
          offsetX: 0,
        },
      ]);

    const overlayConfig = new OverlayConfig({
      hasBackdrop: true,
      backdropClass: ['tw-fixed', 'tw-inset-0', 'tw-bg-transparent', 'tw-opacity-100'],
      panelClass: normalizeClassInput(popoverContent()),
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      width: this.width() === 'auto' ? this.trigger.nativeElement.offsetWidth : undefined,
    });

    this.overlayRef = this.overlay.create(overlayConfig);

    this.overlayRef.backdropClick().subscribe(() => this.closePopover());
  }

  togglePopover(event: Event): void {
    if (this.disabled()) return;

    event.stopPropagation();
    const open = !this.overlayRef.hasAttached();
    this.open.update(() => open);
  }

  _openPopover(): void {
    if (this.disabled()) return;

    if (!this.contentClass) {
      throw new Error('Content class is required to open the popover.');
    }

    const pv: PopoverData<T> = {
      data: this.contentData,
      closePopover: this.closePopover.bind(this),
    };

    const injector = Injector.create({
      providers: [
        {
          provide: POPOVER_DATA,
          useValue: pv,
        },
      ],
    });

    const portal = new ComponentPortal(this.contentClass, this.viewContainerRef, injector);
    this.componentRef = this.overlayRef.attach(portal);

    // Listen for a value when the popover closes
    if (this.componentRef.instance['onClose']) {
      this.componentRef.instance['onClose'].subscribe(() => {
        this.closePopover();
      });
    }
  }

  _closePopover(): void {
    if (this.overlayRef.hasAttached()) {
      this.overlayRef.detach();
    }
  }

  closePopover(): void {
    this.open.update(() => false);
  }

  ngOnDestroy(): void {
    this.overlayRef.dispose();
  }
}
