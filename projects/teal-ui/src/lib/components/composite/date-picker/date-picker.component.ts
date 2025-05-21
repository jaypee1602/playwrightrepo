import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { DatePickerGranularity } from './date-picker.interface';
import { TealUIDatePickerDaysComponent } from './views/days.component';
import { TealUIDatePickerHeaderComponent } from './views/header.component';
import { TealUIDatePickerMonthsComponent } from './views/months.component';
import { TealUIDatePickerYearsComponent } from './views/years.component';
import { firstDayOfWeekForLocale, monthsForLocale, weekDaysForLocale } from './utils/locale';

@Component({
  standalone: true,
  selector: 'tealui-date-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    TealUIDatePickerHeaderComponent,
    TealUIDatePickerYearsComponent,
    TealUIDatePickerMonthsComponent,
    TealUIDatePickerDaysComponent,
  ],
  host: {
    class: 'tw-min-w-[20rem] tw-max-w-xs tw-flex tw-flex-col tw-aspect-square',
  },
  template: `
    <tealui-date-picker-header
      [(displayed)]="displayed"
      [(granularity)]="currentGranularity"
      [monthNames]="monthNames()"
      (previous)="previous()"
      (next)="next()"
    />
    <div class="tw-flex-1 tw-flex tw-justify-stretch tw-items-stretch">
      @if (currentGranularity() === 'day' && displayed()) {
        <tealui-date-picker-days
          [(value)]="value"
          [(displayed)]="displayed"
          [range]="range()"
          [minDate]="minDate()"
          [maxDate]="maxDate()"
          [dayNames]="dayNames()"
          [startOfWeek]="startOfWeek()"
          [showWeekNumbers]="showWeekNumbers()"
          (currentGranularity)="currentGranularity.set($event)"
          (changed)="changed.emit($event)"
        />
      }

      @if (currentGranularity() === 'month' && displayed()) {
        <tealui-date-picker-months
          [(value)]="value"
          [(displayed)]="displayed"
          [range]="range()"
          [minDate]="minDate()"
          [maxDate]="maxDate()"
          [maxGranularity]="maxGranularity()"
          [monthNames]="monthNames()"
          (currentGranularity)="currentGranularity.set($event)"
          (changed)="changed.emit($event)"
        />
      }

      @if (currentGranularity() === 'year' && displayed()) {
        <tealui-date-picker-years
          [(value)]="value"
          [(displayed)]="displayed"
          [range]="range()"
          [minDate]="minDate()"
          [maxDate]="maxDate()"
          [maxGranularity]="maxGranularity()"
          (currentGranularity)="currentGranularity.set($event)"
          (changed)="changed.emit($event)"
        />
      }
    </div>
  `,
})
export class TealUIDatePickerComponent implements AfterViewInit {
  maxGranularity = input<DatePickerGranularity>(DatePickerGranularity.Day);

  minDate = input<Date>();

  maxDate = input<Date>();

  value = model.required<undefined | null | Date | [Date, Date]>();

  displayed = model<Date>();

  locale = input<string>('de-DE');

  monthNames = computed(() => monthsForLocale(this.locale()));

  dayNames = computed(() => weekDaysForLocale(this.locale()));

  startOfWeek = computed(() => firstDayOfWeekForLocale(this.locale()));

  range = input<boolean>(false);

  showWeekNumbers = input<boolean>(false);

  disabled = input<boolean>(false);

  showToday = input<boolean>(false);

  todayLabel = input<string>('Today');

  changed = output<Date | [Date, Date]>();

  protected currentGranularity = signal<DatePickerGranularity>(DatePickerGranularity.Day);
  protected _disabled = false;
  protected _onTouched = output<void>();

  ngAfterViewInit(): void {
    this.currentGranularity.set(this.maxGranularity() ?? DatePickerGranularity.Day);

    // Set the displayed date to the current date
    if (this.displayed() == null) {
      this.displayed.update(() => {
        const date = this.value();
        if (date instanceof Date) {
          const usedDate = date ?? new Date();
          return new Date(usedDate.getFullYear(), usedDate.getMonth(), usedDate.getDate());
        }

        if (Array.isArray(date)) {
          const usedDate = date[0] ?? date[1] ?? new Date();
          return new Date(usedDate.getFullYear(), usedDate.getMonth(), usedDate.getDate());
        }

        return new Date();
      });
    }
  }

  // Disable
  protected get isDisabled(): boolean {
    return this.disabled() || this._disabled;
  }

  // Header
  previous() {
    const granularity = this.currentGranularity();
    if (granularity === DatePickerGranularity.Day) {
      this.displayed.update((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, prev.getDate()));
    }

    if (granularity === DatePickerGranularity.Month) {
      this.displayed.update((prev) => new Date(prev.getFullYear() - 1, prev.getMonth(), prev.getDate()));
    }

    if (granularity === DatePickerGranularity.Year) {
      this.displayed.update((prev) => new Date(prev.getFullYear() - 12, prev.getMonth(), prev.getDate()));
    }
  }

  next() {
    const granularity = this.currentGranularity();
    if (granularity === DatePickerGranularity.Day) {
      this.displayed.update((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, prev.getDate()));
    }

    if (granularity === DatePickerGranularity.Month) {
      this.displayed.update((prev) => new Date(prev.getFullYear() + 1, prev.getMonth(), prev.getDate()));
    }

    if (granularity === DatePickerGranularity.Year) {
      this.displayed.update((prev) => new Date(prev.getFullYear() + 12, prev.getMonth(), prev.getDate()));
    }
  }
}
