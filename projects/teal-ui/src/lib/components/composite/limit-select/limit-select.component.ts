import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignalWithTransform,
  output,
} from '@angular/core';
import { TealUISelectComponent, TealUISelectOption } from '../../form/select/select.component';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tealui-limit-select',
  template: `
    <tealui-select
      ghost="true"
      clearable="false"
      popoverWidth="auto"
      checkmark="false"
      [name]="name()"
      [cut]="cut"
      [options]="displayedLimits()"
      [value]="limit()"
      (changed)="handleChange($event)"
    />
  `,
  imports: [CommonModule, TealUISelectComponent],
})
export class TealUILimitSelectComponent {
  name = input('limit');

  /**
   * The current limit.
   */
  limit: InputSignalWithTransform<string, unknown | undefined> = input('10', {
    transform: (value) => {
      if (value === undefined || value === null) {
        return '10';
      }

      if (typeof value === 'number') {
        return value.toString();
      }

      const v = Number(value);

      if (isNaN(v) || v < 0) {
        return '10';
      }

      return v.toString();
    },
  });

  /**
   * The translation callback for the limit select.
   */
  // translation = input.required<string>();
  translate = input.required<(limit: number) => string>();

  /**
   * Event emitted when the limit changes.
   */
  limitChanged = output<number>();

  limits = input([10, 20, 50, 100]);

  protected displayedLimits = computed<TealUISelectOption[]>(() => {
    return this.limits().map((limit) => ({
      value: limit.toString(),
      text: limit.toString(),
    }));
  });

  cut = ((items: TealUISelectOption[]) => {
    const _items = items?.filter((item) => item?.value !== undefined);
    const selected = Number(_items?.length > 0 ? _items[0].value : this.limit());
    const translate = this.translate();
    const translated = translate(selected);
    return translated;
  }).bind(this);

  /**
   * Handle the limit change.
   * @param value The new limit.
   */
  handleChange(value: string | string[]): void {
    const val = Array.isArray(value) ? value[0] : value;
    const next = Number(val);
    this.limitChanged.emit(next);
  }
}
