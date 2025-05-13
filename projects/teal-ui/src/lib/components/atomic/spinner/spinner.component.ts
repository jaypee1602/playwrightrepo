import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const spinner = cva(['spinner', 'tealui-spinner'], {
  variants: {},
  defaultVariants: {},
});

export type SpinnerProps = VariantProps<typeof spinner>;

@Component({
  selector: 'tealui-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div>
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"
        class="spinner_aj0A"
      />
    </svg>
  </div>`,
  styleUrls: ['./spinner.scss'],
  imports: [CommonModule],
})
export class TealUISpinnerComponent {
  /**
   * Gets the classes for the spinner.
   */
  @HostBinding('class') protected get classes(): string {
    return spinner({});
  }
}
