import { PopoverData } from '../../../atomic/popover/popover.component';
import { FilterPopoverData } from '../filter-menu.component';
import { FilterMenuConfig } from '../filter-menu.interface';

export abstract class TealUIFilterComponent<T, C extends FilterMenuConfig> {
  resetLabel: string;
  submitLabel: string;

  value: T;
  config: C;

  submit: (value: T) => void;

  constructor(w: PopoverData<FilterPopoverData<C, T>>) {
    this.config = w.data.config;
    this.submitLabel = this.config.submitLabel ?? 'Submit';
    this.resetLabel = this.config.resetLabel ?? 'Reset';
    this.submit = w.data.submit;
    this.value = w.data.value;
  }
}
