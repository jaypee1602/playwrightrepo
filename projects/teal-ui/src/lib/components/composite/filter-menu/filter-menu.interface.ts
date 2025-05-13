import { signal, Signal } from '@angular/core';
import { PopoverPanelProps } from '../../atomic/popover/popover.component';

export class FilterMenuConfig {
  type: string;
  width: PopoverPanelProps['width'];

  resetLabel = 'Reset';
  submitLabel = 'Submit';
  searchable = false;

  onReset: () => void | undefined;

  loading: Signal<boolean> = signal(false);

  constructor({
    resetLabel = 'Reset',
    submitLabel = 'Submit',
    searchable = false,
    onReset = undefined,
  }: {
    submitLabel?: string;
    resetLabel?: string;
    searchable?: boolean;
    onReset: () => void;
  }) {
    this.onReset = onReset;
    this.resetLabel = resetLabel;
    this.submitLabel = submitLabel;
    this.searchable = searchable;
  }
}
