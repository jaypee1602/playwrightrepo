import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostBinding,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { compareAsc, Day, getWeek, isSameDay } from 'date-fns';
import { DatePickerGranularity } from '../date-picker.interface';
import { getFullWeeksAsDates } from '../utils/weeks';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';

@Component({
  standalone: true,
  selector: 'tealui-date-picker-days',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TealUIButtonComponent],
  template: `
    @if (showWeekNumbers()) {
      <span class="tw-text-center"></span>
    }
    @for (weekday of weekdays(); track weekdays) {
      <span class="tw-text-center">{{ dayNames()[weekday] }}</span>
    }

    @for (week of weeks(); track week.weekNumber) {
      @if (showWeekNumbers()) {
        <tealui-button disabled="true" ghost="true" class="!tw-w-[unset] tw-text-center">
          {{ week.weekNumber }}
        </tealui-button>
      }

      @for (day of week.days; track day.date.getDate()) {
        <tealui-button
          [class]="day.class"
          [disabled]="day.disabled"
          [color]="day.color"
          [ghost]="day.ghost"
          [active]="day.active"
          (click)="onClick(day.date)"
        >
          {{ day.date.getDate() }}
        </tealui-button>
      }
    }

    <!--
    @for (item of items(); track (item.date.getTime())) {
        
    }
    -->
  `,
  host: {
    class: 'tw-flex-1 tw-grid tw-items-center tw-justify-items-stretch tw-px-2',
  },
})
export class TealUIDatePickerDaysComponent {
  dayNames = input.required<string[]>();
  startOfWeek = input.required<number>();
  showWeekNumbers = input.required<boolean>();
  minDate = input<Date>();
  maxDate = input<Date>();

  value = model<Date | [Date, Date]>();
  displayed = model<Date>();

  range = input.required<boolean>();

  currentGranularity = output<DatePickerGranularity>();
  changed = output<Date | [Date, Date]>();

  temp = signal<Date>(null);
  activeDays = signal<Date[]>([]);

  @HostBinding('style.grid-template-rows') get colCount() {
    const weeks = this.weeks();
    return `repeat(${weeks.length + 1}, minmax(0, 1fr))`;
  }

  @HostBinding('style.grid-template-columns') get rowsCount() {
    const showWeekNumbers = this.showWeekNumbers();
    return `repeat(${showWeekNumbers ? 8 : 7}, minmax(0, 1fr))`;
  }

  weekdays = computed(() => {
    const startDay = this.startOfWeek();
    const days = Array.from({ length: 7 }, (_, i) => (startDay + i) % 7);
    return days;
  });

  weeks = computed(() => {
    const value = this.value();
    const start = this.range() && Array.isArray(value) && value.length == 2 ? value[0] : (value as Date);
    const end = this.range() && Array.isArray(value) && value.length == 2 ? value[1] : (value as Date);

    const _weeks = getFullWeeksAsDates(this.displayed(), { weekStartsOn: this.startOfWeek() as Day });

    return _weeks.map((week) => {
      const weekNumber = getWeek(week[0]);

      const days = week.map((day) => {
        const isFirstOfRange = isSameDay(day, start);
        const isLastOfRange = isSameDay(day, end);
        const isBetween = compareAsc(day, start) > 0 && compareAsc(day, end) < 0;
        const active = isFirstOfRange || isLastOfRange;

        const otherMonth = day.getMonth() !== this.displayed().getMonth();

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
          color: isBetween || otherMonth ? 'grey' : 'primary',
          ghost: !active && !isBetween,
          active: isSameDay(day, this.temp()),
        };
      });

      return { days, weekNumber };
    });
  });

  items = computed(() => {
    // fill the grid with days from month before and after
    // start with the correct first day of the week
    const startDay = new Date(this.displayed().getFullYear(), this.displayed().getMonth(), 1);
    const firstDay = startDay.getDay() - 2;
    const daysInMonth =
      new Date(this.displayed().getFullYear(), this.displayed().getMonth(), 0).getDate() + 2;

    const days = Array.from({ length: 37 }, (_, i) => {
      const day = new Date(this.displayed().getFullYear(), this.displayed().getMonth(), i - firstDay);
      if (day.getDate() > daysInMonth) {
        return null;
      }
      return day;
    })
      .filter((day) => day !== null)
      .slice(0, 35) as Date[] as Date[];

    const value = this.value();
    const start = this.range() && Array.isArray(value) && value.length == 2 ? value[0] : (value as Date);
    const end = this.range() && Array.isArray(value) && value.length == 2 ? value[1] : (value as Date);

    return days.map((day) => {
      const isFirstDayOfRange = isSameDay(day, start);
      const isLastDayOfRange = isSameDay(day, end);
      const isBetween = compareAsc(day, start) > 0 && compareAsc(day, end) < 0;
      const active = isFirstDayOfRange || isLastDayOfRange;

      const c = ['!tw-w-[unset] tw-text-center !tw-border !tw-border-blue-100'];

      if (isBetween || !isLastDayOfRange) {
        c.push('!tw-rounded-r-none');
      }

      if (isBetween || !isFirstDayOfRange) {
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
        active: isSameDay(day, this.temp()),
      };
    });
  });

  onClick(day: Date) {
    if (this.range()) {
      if (!this.temp()) {
        // Set temp if range mode and temp is null
        this.temp.set(day);
      } else {
        // Set value to range if range mode and temp is not null
        const [start, end] = [this.temp(), day].sort(compareAsc);
        this.temp.set(null);
        this.setRange(start, end);
      }
    } else {
      // Single date selection
      this.setSingleDate(day);
    }
  }

  private setSingleDate(newDate: Date) {
    this.value.set(newDate);
    this.changed.emit(newDate);
    this.displayed.set(newDate);
  }

  private setRange(start: Date, end: Date) {
    const range: [Date, Date] = [start, end];
    this.value.set(range);
    this.changed.emit(range);
    this.displayed.set(range[1]);
  }
}
