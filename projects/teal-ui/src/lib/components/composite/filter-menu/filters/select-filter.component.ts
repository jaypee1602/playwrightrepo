import { CommonModule } from '@angular/common';
import { Component, computed, Inject, output, Signal, signal } from '@angular/core';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';
import {
  POPOVER_DATA,
  PopoverData,
  PopoverPanelProps,
  TealUIPopoverComponent,
} from '../../../atomic/popover/popover.component';
import { FilterPopoverData } from '../filter-menu.component';
import { FilterMenuConfig } from '../filter-menu.interface';
import { TealUIFilterComponent } from './filter.component';
import { TealUISelectOption } from '../../../form/select/select.component';

export class SelectFilterMenuConfig extends FilterMenuConfig {
  type = 'select';
  width: PopoverPanelProps['width'] = 'xxs';
  height: PopoverPanelProps['height'] = 'xxs';

  filter = false;
  multiple = false;
  options: Signal<TealUISelectOption[]>;

  constructor({
    multiple,
    options,
    searchable = false,
    submitLabel,
    resetLabel,
    onReset,
  }: Partial<
    Omit<
      {
        [K in keyof SelectFilterMenuConfig]: SelectFilterMenuConfig[K];
      },
      'type' | 'width' | 'height' | 'searchable' | 'submitLabel' | 'resetLabel' | 'onReset'
    > & { submitLabel?: string; resetLabel?: string; onReset: () => void; searchable?: boolean }
  >) {
    super({ submitLabel, resetLabel, onReset, searchable });
    this.multiple = multiple;
    this.options = options;
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
  selector: 'tealui-filter-menu-select',
  template: `
    <div class="tw-gap-2 tw-flex tw-flex-col tw-max-h-64 tw-min-w-48">
      <div class="tw-gap-1 tw-flex tw-flex-col tw-max-h-44 tw-overflow-y-auto">
        @for (option of options(); track option.value) {
          <tealui-button
            class="!tw-w-[unset] !tw-justify-start"
            color="primary"
            ghost="true"
            [icon]="icon(option.value)"
            [selected]="selected(option.value)"
            (click)="onChange(option.value)"
          >
            {{ option.text }}
          </tealui-button>
        } @empty {
          <div>There are no options.</div>
        }
      </div>
      <div
        class="shrink-0 tw-flex tw-flex-col tw-gap-2 tw-justify-end tw-my-2 tw-border-solid tw-border-teal-grey-200 tw-border-0 tw-border-t tw-pt-4"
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
        >
          {{ resetLabel }}
        </tealui-button>
      </div>
    </div>
  `,
})
export class TealUISelectFilterComponent extends TealUIFilterComponent<string[], SelectFilterMenuConfig> {
  protected loading = computed(() => this.config.loading() === true);

  protected options = computed(() => this.config.options() ?? []);
  protected filteredOptions = computed(() => {
    if (!this.config.filter || this.query() === '') {
      return this.options();
    }

    return this.options().filter((option) => {
      return (
        option.text.toLowerCase().includes(this.query()) ||
        option.value.toLowerCase().includes(this.query()) ||
        option.label.toLowerCase().includes(this.query())
      );
    });
  });

  protected query = signal('');

  closed = output();

  constructor(@Inject(POPOVER_DATA) w: PopoverData<FilterPopoverData<SelectFilterMenuConfig, string[]>>) {
    super(w);
  }

  icon(key: string) {
    return this.selected(key) ? 'bootstrapCheckSquareFill' : 'bootstrapSquare';
  }

  selected(key: string) {
    return (this.value ?? []).includes(key);
  }

  onChange(value: string) {
    if (this.config.multiple) {
      this.value = (this.value ?? []).includes(value)
        ? this.value.filter((v) => v !== value)
        : [...(this.value ?? []), value];
    } else {
      this.value = [value];
    }
  }

  get data() {
    return this.value;
  }
}
