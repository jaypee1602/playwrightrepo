import { CommonModule } from '@angular/common';
import { Component, Inject, output } from '@angular/core';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';
import { POPOVER_DATA, PopoverData, TealUIPopoverComponent } from '../../../atomic/popover/popover.component';
import { FilterPopoverData } from '../filter-menu.component';
import { FilterMenuConfig } from '../filter-menu.interface';
import { TealUIDatePickerComponent } from './../../date-picker/date-picker.component';
import { TealUIFilterComponent } from './filter.component';
import { DatePickerGranularity } from '../../date-picker/date-picker.interface';

export class DateFilterMenuConfig extends FilterMenuConfig {
  type = 'date';
  searchable = false;

  locale: string;

  maxGranularity: DatePickerGranularity;
  range: boolean;
  minDate: Date;
  maxDate: Date;

  constructor({
    maxGranularity,
    range,
    minDate,
    maxDate,
    submitLabel,
    resetLabel,
    onReset,
    locale,
  }: Partial<
    Omit<
      {
        [K in keyof DateFilterMenuConfig]: DateFilterMenuConfig[K];
      },
      'type' | 'searchable' | 'submitLabel' | 'resetLabel' | 'reset'
    > & { submitLabel?: string; resetLabel?: string; onReset: () => void }
  >) {
    super({ submitLabel, resetLabel, onReset });
    this.maxGranularity = maxGranularity;
    this.range = range;
    this.minDate = minDate;
    this.maxDate = maxDate;
    this.locale = locale ?? 'de-DE';
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent, TealUIDatePickerComponent],
  selector: 'tealui-filter-menu-date',
  template: `
    <div class="tw-gap-2 tw-flex tw-flex-col tw-min-w-56">
      <div class="tw-gap-1 tw-p-1 tw-flex tw-flex-col tw-overflow-y-auto">
        <tealui-date-picker
          showWeekNumbers="true"
          [maxGranularity]="config.maxGranularity"
          [minDate]="config.minDate"
          [maxDate]="config.maxDate"
          [locale]="config.locale"
          [range]="config.range"
          [value]="data"
          (changed)="onChange($event)"
        />
      </div>
      <div
        class="tw-flex tw-flex-col tw-gap-2 tw-justify-end tw-mt-2 tw-border-solid tw-border-teal-grey-200 tw-border-0 tw-border-t tw-pt-4"
      >
        <tealui-button
          class="!tw-w-[unset]"
          (click)="submit(value); closed.emit()"
          ghost="false"
          color="primary"
        >
          {{ submitLabel }}
        </tealui-button>
        <tealui-button
          class="!tw-w-[unset]"
          (click)="config.onReset(); closed.emit()"
          ghost="false"
          color="secondary"
          >{{ resetLabel }}</tealui-button
        >
      </div>
    </div>
  `,
})
export class TealUIDateFilterComponent extends TealUIFilterComponent<Date[], DateFilterMenuConfig> {
  closed = output();

  constructor(@Inject(POPOVER_DATA) w: PopoverData<FilterPopoverData<DateFilterMenuConfig, Date[]>>) {
    super(w);
  }

  get data() {
    return this.value ?? new Date();
  }

  onChange(e) {
    this.value = e;
  }
}
