import { animate, style, transition, trigger } from '@angular/animations';
import { Overlay, OverlayPositionBuilder, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  ElementRef,
  HostListener,
  inject,
  input,
  Input,
  ViewEncapsulation,
  OnInit,
} from '@angular/core';

@Component({
  selector: 'tealui-tooltip-panel',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  animations: [
    trigger('fadeIn', [
      transition(':enter', [style({ opacity: 0 }), animate('150ms', style({ opacity: 1 }))]),
    ]),
  ],
  styles: [
    `
      .tealui-tooltip-panel .arrow {
        width: 0;
        height: 0;
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
      }

      .arrow-down-center {
        transform: translateY(-0.7rem);
      }

      .arrow-up-center {
        transform: translateY(0.7rem);
      }

      .arrow-down-left {
        transform: translateY(-0.7rem) translateX(-0.7rem);
      }

      .arrow-up-left {
        transform: translateY(0.7rem) translateX(-0.7rem);
      }

      .arrow-down-right {
        transform: translateY(-0.7rem) translateX(0.7rem);
      }

      .arrow-up-right {
        transform: translateY(0.7rem) translateX(0.7rem);
      }

      .arrow-down-center .tealui-tooltip-panel .arrow {
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top-width: 6px;
        border-top-style: solid;
        bottom: -6px;
      }

      .arrow-up-center .tealui-tooltip-panel .arrow {
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-bottom-width: 6px;
        border-bottom-style: solid;
        top: -6px;
      }

      .arrow-down-left .tealui-tooltip-panel .arrow {
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top-width: 6px;
        border-top-style: solid;
        bottom: -6px;
        left: 0;
      }

      .arrow-up-left .tealui-tooltip-panel .arrow {
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-bottom-width: 6px;
        border-bottom-style: solid;
        top: -6px;
        left: 0;
      }

      .arrow-down-right .tealui-tooltip-panel .arrow {
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top-width: 6px;
        border-top-style: solid;
        bottom: -6px;
        right: 0;
      }

      .arrow-up-right .tealui-tooltip-panel .arrow {
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-bottom-width: 6px;
        border-bottom-style: solid;
        top: -6px;
        right: 0;
      }
    `,
  ],
  template: `
    <div class="tealui-tooltip-panel tw-block" @fadeIn>
      <div class="tw-px-2 tw-py-1 tw-bg-teal-900 tw-text-white tw-rounded tw-shadow-lg">
        <div class="tw-text-xs">{{ text }}</div>
      </div>
      <div class="arrow tw-border-teal-900"></div>
    </div>
  `,
})
export class AwesomeTooltipComponent {
  @Input() text;
}

/**
 * TealUITooltipComponent is a component that displays a tooltip when the trigger element is clicked.
 * It can be used to display additional information or actions related to the trigger element.
 * It also can be used to display a menu or a list of options.
 */
@Component({
  selector: 'tealui-tooltip',
  template: `<ng-content></ng-content>`,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  host: {
    class: 'tw-relative tw-fit-content tw-inline-block',
  },
})
export class TealUITooltipComponent implements OnInit {
  tooltip = input.required<string>();

  showDelay = input<number>(200);

  private overlayRef: OverlayRef;

  private elementRef = inject(ElementRef);

  private showTimeoutId: number;

  constructor(
    private overlayPositionBuilder: OverlayPositionBuilder,
    private overlay: Overlay,
  ) {}

  ngOnInit(): void {
    const positionStrategy = this.overlayPositionBuilder.flexibleConnectedTo(this.elementRef).withPositions([
      {
        originX: 'center',
        originY: 'top',
        overlayX: 'center',
        overlayY: 'bottom',
        panelClass: 'arrow-down-center',
      },
      {
        originX: 'center',
        originY: 'bottom',
        overlayX: 'center',
        overlayY: 'top',
        panelClass: 'arrow-up-center',
      },
      {
        originX: 'start',
        originY: 'top',
        overlayX: 'start',
        overlayY: 'bottom',
        panelClass: 'arrow-down-left',
      },
      {
        originX: 'end',
        originY: 'top',
        overlayX: 'end',
        overlayY: 'bottom',
        panelClass: 'arrow-down-right',
      },
      {
        originX: 'start',
        originY: 'bottom',
        overlayX: 'start',
        overlayY: 'top',
        panelClass: 'arrow-up-left',
      },
      {
        originX: 'end',
        originY: 'bottom',
        overlayX: 'end',
        overlayY: 'top',
        panelClass: 'arrow-up-right',
      },
    ]);

    this.overlayRef = this.overlay.create({ positionStrategy });
  }

  show() {
    // Create tooltip portal
    const tooltipPortal = new ComponentPortal(AwesomeTooltipComponent);

    // Attach tooltip portal to overlay
    const tooltipRef: ComponentRef<AwesomeTooltipComponent> = this.overlayRef.attach(tooltipPortal);

    // Pass content to tooltip component instance
    tooltipRef.instance.text = this.tooltip();
  }

  hide() {
    this.overlayRef.detach();
  }

  @HostListener('mouseenter', ['$event'])
  onMouseEnter(e: MouseEvent): void {
    if (e.currentTarget === e.target && !this.overlayRef.hasAttached()) {
      e.stopPropagation();
      this.showTimeoutId = setTimeout(() => {
        this.show();
      }, this.showDelay()) as unknown as number;
    }
  }

  @HostListener('mouseleave', ['$event'])
  onMouseLeave(e: MouseEvent): void {
    if (e.currentTarget === e.target) {
      e.stopPropagation();
      clearTimeout(this.showTimeoutId);
      this.hide();
    }
  }
}
