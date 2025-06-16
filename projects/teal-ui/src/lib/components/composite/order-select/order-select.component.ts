import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { TealUISelectComponent, TealUISelectOption } from '../../form/select/select.component';

function parsePageOrder(value: string | undefined): PageOrder {
  if (value === undefined || value === null) {
    return PageOrder.Ascending;
  }

  return value === PageOrder.Descending ? PageOrder.Descending : PageOrder.Ascending;
}

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tealui-order-select',
  template: `
    <tealui-select
      ghost="true"
      clearable="false"
      popoverWidth="auto"
      checkmark="false"
      [name]="name()"
      [cut]="cut"
      [options]="displayedOrders()"
      [value]="order()?.toString()"
      (changed)="handleChange($event)"
    />
  `,
  imports: [CommonModule, TealUISelectComponent],
})
export class TealUIOrderSelectComponent {
  name = input('order');

  order = input(PageOrder.Ascending, { transform: parsePageOrder });

  labelAscending = input.required<string>();
  labelDescending = input.required<string>();

  /**
   * Event emitted when the order changes.
   */
  orderChanged = output<PageOrder>();

  displayedOrders = computed(() => {
    return [
      { value: PageOrder.Ascending, text: this.labelAscending() },
      { value: PageOrder.Descending, text: this.labelDescending() },
    ];
  });

  cut = ((items: TealUISelectOption[]) => {
    const _items = items?.filter((item) => item?.value !== undefined);
    const selected = _items?.length > 0 ? _items[0].value : this.order();
    const translated = selected === PageOrder.Ascending ? this.labelAscending() : this.labelDescending();
    return translated;
  }).bind(this);

  /**
   * Handle the order change.
   * @param value The new order.
   */
  handleChange(value: string | string[]): void {
    const val = Array.isArray(value) ? value[0] : value;
    const next = parsePageOrder(val);
    this.orderChanged.emit(next);
  }
}
