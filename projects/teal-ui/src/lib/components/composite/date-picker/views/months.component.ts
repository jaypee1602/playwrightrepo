import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, model, output, signal } from '@angular/core';
import { compareAsc, endOfMonth, isSameMonth, startOfMonth } from 'date-fns';
import { DatePickerGranularity } from '../date-picker.interface';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';

@Component({
  standalone: true,
  selector: 'tealui-date-picker-months',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TealUIButtonComponent],
  template: `
    @for (month of months(); track month.date.getTime()) {
      <tealui-button
        [class]="month.class"
        [disabled]="month.disabled"
        [color]="month.color"
        [ghost]="month.ghost"
        [active]="month.active"
        (click)="onClick(month.date)"
      >
        {{ monthNames()[month.date.getMonth()] }}
      </tealui-button>
    }
  `,
  host: {
    class: 'tw-flex-1 tw-grid tw-items-center tw-justify-items-stretch tw-grid-cols-3 tw-grid-rows-4 tw-px-2',
  },
})
export class TealUIDatePickerMonthsComponent {
  monthNames = input.required<string[]>();

  value = model<Date | [Date, Date]>();
  displayed = model<Date>();
  minDate = input<Date>();
  maxDate = input<Date>();

  range = input.required<boolean>();
  maxGranularity = input.required<DatePickerGranularity>();

  currentGranularity = output<DatePickerGranularity>();
  changed = output<Date | [Date, Date]>();

  temp = signal<Date>(null);

  months = computed(() => {
    const startMonth = 0;

    const value = this.value();
    const start = this.range() && Array.isArray(value) && value.length == 2 ? value[0] : (value as Date);
    const end = this.range() && Array.isArray(value) && value.length == 2 ? value[1] : (value as Date);

    return Array.from(
      { length: 12 },
      (_, i) => new Date(this.displayed().getFullYear(), startMonth + i, 1),
    ).map((day) => {
      const isFirstOfRange = isSameMonth(day, start);
      const isLastOfRange = isSameMonth(day, end);
      const isBetween = compareAsc(startOfMonth(day), start) > 0 && compareAsc(endOfMonth(day), end) < 0;
      const active = isFirstOfRange || isLastOfRange;

      const c = ['!tw-w-[unset] tw-text-center'];

      if (isBetween || !isLastOfRange) {
        c.push('!tw-rounded-r-none');
      }

      if (isBetween || !isFirstOfRange) {
        c.push('!tw-rounded-l-none');
      }

      const disabled =
        (this.minDate() && compareAsc(day, this.minDate()) < 0) ||
        (this.maxDate() && compareAsc(day, this.maxDate()) > 0);

      return {
        date: day,
        class: c.join(' '),
        disabled,
        color: isBetween ? 'grey' : 'primary',
        ghost: !active && !isBetween,
        active: isSameMonth(day, this.temp()),
      };
    });
  });

  active = computed(() => {
    const usedValue = Array.isArray(this.value()) ? this.value()[0] : this.value();
    return usedValue;
  });

  onClick(month: Date) {
    if (this.maxGranularity() === DatePickerGranularity.Month) {
      if (this.range()) {
        if (!this.temp()) {
          // Set temp if range mode and temp is null
          this.temp.set(month);
        } else {
          // Set value to range if range mode and temp is not null
          const [start, end] = [this.temp(), month].sort(compareAsc);
          this.temp.set(null);
          this.setRange(start, end, false);
        }
      } else {
        // Single date selection
        this.setSingleDate(month, false);
      }
    } else {
      // Fallback for other granularities
      this.setSingleDate(month, true);
    }
  }

  private setSingleDate(month: Date, navigate: boolean) {
    const newDate = new Date(this.displayed().getFullYear(), month.getMonth(), 1);
    this.value.set(newDate);
    this.changed.emit(newDate);
    this.displayed.set(newDate);
    if (navigate) this.currentGranularity.emit(DatePickerGranularity.Day);
  }

  private setRange(start: Date, end: Date, navigate: boolean) {
    const range: [Date, Date] = [
      startOfMonth(new Date(start.getFullYear(), start.getMonth(), 1)),
      endOfMonth(new Date(end.getFullYear(), end.getMonth(), 1)),
    ];

    this.value.set(range);
    this.changed.emit(range);
    this.displayed.set(range[1]);

    if (navigate) this.currentGranularity.emit(DatePickerGranularity.Day);
  }
}
