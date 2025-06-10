import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostBinding,
  input,
  numberAttribute,
} from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const spinner = cva('tealui-spinner', {
  variants: {
    success: {
      true: ['tw-text-kiwi-700'],
      false: ['tw-text-teal-900'],
    },
    failed: {
      true: ['!tw-text-tomato-700'],
      false: [],
    },
  },
  defaultVariants: {
    success: false,
    failed: false,
  },
});

export type SpinnerProps = VariantProps<typeof spinner>;

@Component({
  selector: 'tealui-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="_size * 2"
      [attr.height]="_size * 2"
      [attr.viewBox]="_viewBox"
      [class.tw-animate-spin]="_spin"
      class="tw-block tw-rounded-full tw-text-inherit"
      fill="none"
      [attr.data-failed]="failed()"
      [attr.data-complete]="progress() === 1"
    >
      <circle
        *ngIf="background()"
        class="tw-text-gray-200 dark:tw-text-gray-700 tw-stroke-current"
        [attr.stroke-width]="_strokeWidth"
        [attr.cx]="_size"
        [attr.cy]="_size"
        [attr.r]="_size"
      />

      <circle
        class="tw-text-inherit tw-stroke-current"
        [attr.stroke-width]="_strokeWidth"
        [attr.stroke-dasharray]="_circumference"
        [attr.stroke-dashoffset]="_calculatedOffset"
        [attr.cx]="_size"
        [attr.cy]="_size"
        [attr.r]="_size"
        stroke-linecap="round"
        [class.tw-transition-all]="animated()"
        [style.transition-duration]="'0.3s'"
        [style.transform]="'rotate(-90deg)'"
        [style.transform-origin]="'50% 50%'"
      />

      <g class="tw-origin-center" [style]="_iconStyle">
        <path
          *ngIf="this.success()"
          class="tw-text-inherit tw-fill-current"
          [attr.stroke-width]="_strokeWidth"
          stroke-linecap="round"
          d="M20.664 5.253a1 1 0 0 1 .083 1.411l-10.666 12a1 1 0 0 1-1.495 0l-5.333-6a1 1 0 0 1 1.494-1.328l4.586 5.159 9.92-11.16a1 1 0 0 1 1.411-.082z"
        />

        <path
          *ngIf="this.failed()"
          class="tw-text-inherit tw-fill-current"
          [attr.stroke-width]="_strokeWidth"
          stroke-linecap="round"
          d="M12 14a1 1 0 0 1-1-1V7a1 1 0 1 1 2 0v6a1 1 0 0 1-1 1zm-1.5 2.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0z"
        />
      </g>
    </svg>
  `,
  imports: [CommonModule],
})
export class TealUISpinnerComponent {
  class = input<string>();

  animated = input<boolean>(true);

  progress = input(undefined, { transform: numberAttribute });

  failed = input<boolean>(false);

  hasProgress = computed(() => this.progress() !== undefined && this.progress() > 0);

  background = input<boolean>(true);

  size = input<'4' | '5' | '6' | '7' | '16'>('6');

  protected get _size(): number {
    if (this.size() === '5') return 10;
    if (this.size() === '6') return 12;
    if (this.size() === '7') return 16;
    if (this.size() === '16') return 32;
    return 8;
  }

  protected get _strokeWidth(): number {
    if (this.size() === '5') return 3;
    if (this.size() === '6') return 5;
    if (this.size() === '7') return 7;
    if (this.size() === '16') return 10;
    return 2;
  }

  protected get _iconStyle(): string {
    if (this.size() === '5') return 'scale: 0.5; transform: translate(-2px, -1px);';
    if (this.size() === '6') return 'scale: 0.6; transform: translate(0px, 0px);';
    if (this.size() === '7') return 'scale: 0.7; transform: translate(4px, 4px);';
    if (this.size() === '16') return 'scale: 2; transform: translate(20px, 20px);';
    return 'scale: 0.4; transform: translate(-4px, -3px);';
  }

  protected get _viewBox(): string {
    return `0 0 ${this._size * 2} ${this._size * 2}`;
  }

  protected get _circumference(): number {
    return 2 * Math.PI * this._size;
  }

  protected get _calculatedOffset(): number {
    let fillPercentage = 0.66;

    if (this.failed()) {
      fillPercentage = 1;
    } else if (this.hasProgress()) {
      fillPercentage = this.progress();
    }

    return this._circumference - fillPercentage * this._circumference;
  }

  protected get _spin(): boolean {
    return (
      (!this.progress() || this.progress() < 1) && !this.failed() && this.animated() && !this.hasProgress()
    );
  }

  protected success = computed(() => this.progress() === 1 && !this.failed());

  /**
   * Gets the classes for the spinner.
   */
  @HostBinding('class') protected get classes(): string {
    return spinner({
      class: this.class,
      success: this.success(),
      failed: this.failed(),
    });
  }
}
