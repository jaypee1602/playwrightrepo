import { CommonModule } from '@angular/common';
import { Component, Inject, output } from '@angular/core';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';
import { POPOVER_DATA, PopoverData, TealUIPopoverComponent } from '../../../atomic/popover/popover.component';
import { TealUIInputComponent } from '../../../form/input/input.component';
import { FilterPopoverData } from '../filter-menu.component';
import { FilterMenuConfig } from '../filter-menu.interface';
import { TealUIFilterComponent } from './filter.component';

export class NumberFilterMenuConfig extends FilterMenuConfig {
  type = 'number';

  min?: number;
  max?: number;
  unit?: string;

  minPlaceholder?: string;
  maxPlaceholder?: string;
  placeholder?: string;

  constructor({
    min,
    max,
    unit,
    placeholder,
    minPlaceholder,
    maxPlaceholder,
    submitLabel,
    resetLabel,
    onReset,
  }: Partial<
    Omit<
      {
        [K in keyof NumberFilterMenuConfig]: NumberFilterMenuConfig[K];
      },
      'type' | 'width' | 'height' | 'submitLabel' | 'resetLabel' | 'onReset'
    > & { submitLabel?: string; resetLabel?: string; onReset: () => void }
  >) {
    super({ submitLabel, resetLabel, onReset, searchable: false });
    this.min = min;
    this.max = max;
    this.unit = unit;
    this.minPlaceholder = minPlaceholder;
    this.maxPlaceholder = maxPlaceholder;
    this.placeholder = placeholder;
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent, TealUIInputComponent],
  selector: 'tealui-filter-menu-number',
  template: `
    <div class="tw-gap-2 tw-flex tw-flex-col tw-min-w-52">
      <div class="tw-gap-4 tw-flex tw-flex-col">
        <tealui-input
          type="number"
          [min]="config.min"
          [max]="config.max"
          [clearable]="false"
          class="tw-flex-1"
          [placeholder]="placeholder"
          [trailing]="config.unit"
          [value]="single"
          (changed)="onChangeAll($event)"
        />
        <div
          class="tw-flex tw-flex-1 tw-flex-col tw-gap-3 tw-justify-between tw-border-solid tw-border-0 tw-border-t tw-border-teal-grey-200 tw-pt-4"
        >
          <tealui-input
            type="number"
            [min]="config.min"
            [max]="config.max"
            [clearable]="false"
            class="tw-flex-1"
            [leading]="minPlaceholder"
            [trailing]="config.unit"
            [value]="min"
            (changed)="onChangeMin($event)"
          />
          <tealui-input
            type="number"
            [min]="config.min"
            [max]="config.max"
            [clearable]="false"
            class="tw-flex-1"
            [leading]="maxPlaceholder"
            [trailing]="config.unit"
            [value]="max"
            (changed)="onChangeMax($event)"
          />
        </div>
      </div>
      <div
        class="tw-flex tw-flex-col tw-gap-2 tw-justify-end tw-items-stretch tw-mt-2 tw-border-solid tw-border-teal-grey-200 tw-border-0 tw-border-t tw-pt-4"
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
export class TealUINumberFilterComponent extends TealUIFilterComponent<string[], NumberFilterMenuConfig> {
  closed = output();

  constructor(@Inject(POPOVER_DATA) w: PopoverData<FilterPopoverData<NumberFilterMenuConfig, string[]>>) {
    super(w);
  }

  onChangeAll(e) {
    const value = e.target.value;
    this.value = [value, value];
  }

  onChangeMin(e) {
    const value = e.target.value;
    const max = this.value && this.value.length > 1 ? this.value[1] : undefined;
    this.value = [value, max];
  }

  onChangeMax(e) {
    const value = e.target.value;
    const min = this.value && this.value.length > 0 ? this.value[0] : undefined;
    this.value = [min, value];
  }

  get single() {
    if (this.min === this.max) {
      return this.min;
    }
    return '';
  }

  get min() {
    return this.value && this.value.length > 0 ? (this.value[0] ?? '') : '';
  }

  get max() {
    return this.value && this.value.length > 1 ? (this.value[1] ?? '') : '';
  }

  get placeholder() {
    return this.config.placeholder ?? '';
  }

  get minPlaceholder() {
    return this.config.minPlaceholder ?? 'Min';
  }

  get maxPlaceholder() {
    return this.config.maxPlaceholder ?? 'Max';
  }

  get data() {
    return this.value;
  }
}
