import { CommonModule } from '@angular/common';
import { Component, Inject, output } from '@angular/core';
import { TealUIButtonComponent } from '../../../atomic/button/button.component';
import {
  POPOVER_DATA,
  PopoverData,
  PopoverPanelProps,
  TealUIPopoverComponent,
} from '../../../atomic/popover/popover.component';
import { TealUIInputComponent } from '../../../form/input/input.component';
import { FilterPopoverData } from '../filter-menu.component';
import { FilterMenuConfig } from '../filter-menu.interface';
import { TealUIFilterComponent } from './filter.component';

export class StringFilterMenuConfig extends FilterMenuConfig {
  type = 'string';
  width: PopoverPanelProps['width'] = 'xxs';
  height: PopoverPanelProps['height'] = 'xxs';

  constructor({
    searchable = false,
    submitLabel,
    resetLabel,
    onReset,
  }: Partial<
    Omit<
      {
        [K in keyof StringFilterMenuConfig]: StringFilterMenuConfig[K];
      },
      'type' | 'width' | 'height' | 'searchable' | 'submitLabel' | 'resetLabel' | 'onReset'
    > & { submitLabel?: string; resetLabel?: string; onReset: () => void; searchable?: boolean }
  >) {
    super({ submitLabel, resetLabel, onReset, searchable });
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent, TealUIInputComponent],
  selector: 'tealui-filter-menu-string',
  template: `
    <div class="tw-gap-2 tw-flex tw-flex-col tw-min-w-56">
      <div class="tw-gap-1 tw-p-1 tw-flex tw-flex-col tw-max-h-52 tw-overflow-y-auto">
        <tealui-input type="text" [clearable]="true" [value]="_value" (changed)="onChange($event)" />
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
        >
          {{ resetLabel }}
        </tealui-button>
      </div>
    </div>
  `,
})
export class TealUIStringFilterComponent extends TealUIFilterComponent<string, StringFilterMenuConfig> {
  closed = output();

  query = '';

  constructor(@Inject(POPOVER_DATA) w: PopoverData<FilterPopoverData<StringFilterMenuConfig, string>>) {
    super(w);
  }

  onChange(e) {
    const value = e.target.value;
    this.value = value ?? '';
  }

  get _value() {
    return this.value ?? '';
  }

  get data() {
    return this.value;
  }
}
