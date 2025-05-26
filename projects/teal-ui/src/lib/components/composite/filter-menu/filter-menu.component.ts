import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, EventEmitter, input, Output } from '@angular/core';
import { ButtonProps, TealUIButtonComponent } from '../../atomic/button/button.component';
import { TealUIPopoverComponent } from '../../atomic/popover/popover.component';
import { FilterMenuConfig } from './filter-menu.interface';
import { TealUIDateFilterComponent } from './filters/date-filter.component';
import { TealUINumberFilterComponent } from './filters/number-filter.component';
import { TealUISelectFilterComponent } from './filters/select-filter.component';
import { TealUIStringFilterComponent } from './filters/string-filter.component';

const ComponentMap = {
  date: TealUIDateFilterComponent,
  number: TealUINumberFilterComponent,
  select: TealUISelectFilterComponent,
  string: TealUIStringFilterComponent,
};

export interface FilterPopoverData<
  C extends FilterMenuConfig,
  T = string | string[] | number[] | boolean[] | Date[] | string[],
> {
  config: C;
  value: T;
  submit: (value: T) => void;
}

@Component({
  standalone: true,
  imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tealui-filter-menu',
  template: `
    <tealui-popover class="tw-h-full" [contentClass]="content()" [contentData]="_popoverData()">
      <tealui-button
        class="!tw-h-full tw-ml-1"
        size="small"
        [active]="active()"
        [color]="_color"
        [ghost]="ghost()"
        [icon]="icon()"
      />
    </tealui-popover>
  `,
})
export class TealUIFilterMenuComponent<
  C extends FilterMenuConfig,
  T = string | string[] | number[] | boolean[] | Date[] | string[],
> {

  color = input<ButtonProps["color"]>('grey');
  activeColor = input<ButtonProps["color"]>('primary');

  icon = input<string>('monoFilterAlt');
  ghost = input<boolean>(true);

  filter = input<C>();
  value = input<T | undefined>();

  content = computed(() => ComponentMap[this.filter().type]);

  active = computed(() => {
    const value = this.value();
    let _value: T[] = Array.isArray(value) ? value : [value];
    _value = _value.filter((v) => v !== undefined && v !== null);
    return _value.length > 0;
  });

  /**
   *
   */
  @Output() changed = new EventEmitter<T>();

  get _color() {
    return this.active() ? this.activeColor() : this.color();
  }

  // Popover
  protected _popoverData = computed<FilterPopoverData<C, T>>(() => ({
    config: this.filter(),
    value: this.value(),
    submit: (value: T) => {
      this.changed.emit(value);
    },
  }));

  handleSubmit(value: T) {
    this.changed.emit(value);
  }
}
