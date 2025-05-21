import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { DatePickerGranularity } from '../date-picker.interface';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';

@Component({
  standalone: true,
  selector: 'tealui-date-picker-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TealUIButtonComponent],
  template: `
    <tealui-button ghost="true" (click)="previous.emit()" icon="monoChevronLeft"></tealui-button>
    @if (granularity() === 'day' || granularity() === 'month') {
      <tealui-button ghost="true" (click)="onClickYear()">
        {{ displayed()?.getFullYear() }}
      </tealui-button>
    }
    @if (granularity() === 'day') {
      <tealui-button ghost="true" (click)="onClickMonth()">
        {{ monthNames()[displayed()?.getMonth() ?? 0].slice(0, 3) }}
      </tealui-button>
    }
    <tealui-button ghost="true" (click)="next.emit()" icon="monoChevronRight"></tealui-button>
  `,
  host: {
    class: 'tw-flex tw-items-center tw-justify-between tw-gap-2 tw-px-2 pt-2',
  },
})
export class TealUIDatePickerHeaderComponent {
  monthNames = input.required<string[]>();

  granularity = model.required<DatePickerGranularity>();

  displayed = model<Date>();

  next = output<void>();
  previous = output<void>();

  onClickYear() {
    this.granularity.set(DatePickerGranularity.Year);
  }

  onClickMonth() {
    this.granularity.set(DatePickerGranularity.Month);
  }
}
