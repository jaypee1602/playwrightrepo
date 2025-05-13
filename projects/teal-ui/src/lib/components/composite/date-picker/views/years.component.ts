import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, model, output, signal } from '@angular/core';
import { compareAsc, endOfYear, isSameYear, startOfYear } from 'date-fns';
import { DatePickerGranularity } from '../date-picker.interface';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';

@Component({
  standalone: true,
  selector: 'tealui-date-picker-years',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TealUIButtonComponent],
  template: `
    @for (year of years(); track year.date.getTime()) {
      <tealui-button
        [class]="year.class"
        [disabled]="year.disabled"
        [color]="year.color"
        [ghost]="year.ghost"
        [active]="year.active"
        (click)="onClick(year.date)"
      >
        {{ year.date.getFullYear() }}
      </tealui-button>
    }
  `,
  host: {
    class: 'tw-flex-1 tw-grid tw-items-center tw-justify-items-stretch tw-grid-cols-3 tw-grid-rows-4 tw-px-2',
  },
})
export class TealUIDatePickerYearsComponent {
  value = model<Date | [Date, Date]>();
  displayed = model<Date>();
  minDate = input<Date>();
  maxDate = input<Date>();

  range = input.required<boolean>();
  maxGranularity = input.required<DatePickerGranularity>();

  currentGranularity = output<DatePickerGranularity>();
  changed = output<Date | [Date, Date]>();

  temp = signal<Date>(null);

  years = computed(() => {
    const YEARS_PER_PAGE = 12;
    const year = this.displayed().getFullYear();
    const startYear = Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE;
    const years = Array.from({ length: YEARS_PER_PAGE }, (_, i) => new Date(startYear + i, 0, 1));

    const value = this.value();
    const start = this.range() && Array.isArray(value) && value.length == 2 ? value[0] : (value as Date);
    const end = this.range() && Array.isArray(value) && value.length == 2 ? value[1] : (value as Date);

    return years.map((day) => {
      const isFirstOfRange = isSameYear(day, start);
      const isLastOfRange = isSameYear(day, end);
      const isBetween = compareAsc(startOfYear(day), start) > 0 && compareAsc(endOfYear(day), end) < 0;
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
        active: isSameYear(day, this.temp()),
      };
    });
  });

  active = computed(() => {
    const usedValue = Array.isArray(this.value()) ? this.value()[0] : this.value();
    return usedValue;
  });

  onClick(year: Date) {
    if (this.maxGranularity() === DatePickerGranularity.Year) {
      if (this.range()) {
        if (!this.temp()) {
          // Set temp if range mode and temp is null
          this.temp.set(year);
        } else {
          // Set value to range if range mode and temp is not null
          const [start, end] = [this.temp(), year].sort(compareAsc);
          this.temp.set(null);
          this.setRange(start, end, false);
        }
      } else {
        // Single date selection
        this.setSingleDate(year, false);
      }
    } else {
      // Fallback for other granularities
      this.setSingleDate(year, true);
    }
  }

  private setSingleDate(year: Date, navigate: boolean) {
    const newDate = new Date(year.getFullYear(), 0, 1);
    this.value.set(newDate);
    this.changed.emit(newDate);
    this.displayed.set(newDate);
    if (navigate) this.currentGranularity.emit(DatePickerGranularity.Month);
  }

  private setRange(start: Date, end: Date, navigate: boolean) {
    const range: [Date, Date] = [
      startOfYear(new Date(start.getFullYear(), start.getMonth(), start.getDate())),
      endOfYear(new Date(end.getFullYear(), end.getMonth(), end.getDate())),
    ];

    this.value.set(range);
    this.changed.emit(range);
    this.displayed.set(range[1]);

    if (navigate) this.currentGranularity.emit(DatePickerGranularity.Month);
  }
}
