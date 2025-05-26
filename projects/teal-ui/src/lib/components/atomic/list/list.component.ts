import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, HostBinding, input, output } from '@angular/core';
import { TealUIListItemComponent } from './list-item.component';
import { ListItem, ListItems } from './list.interface';
import { ListProps, ListVariance } from './list.variance';
import { TealUIListItemSkeletonComponent } from './list-item-skeleton.component';
import { TealUISpinnerComponent } from '../spinner/spinner.component';

@Component({
  selector: 'tealui-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tw-list-none tw-flex tw-flex-col tw-items-stretch tw-gap-4">
      @for (item of _items(); track item.key) {
        @if (loading()) {
          <tealui-list-item-skeleton [size]="size()" />
        } @else {
          <tealui-list-item
            [loading]="loading()"
            [size]="size()"
            [readonly]="readonly() || item.readonly"
            [disabled]="disabled() || item.disabled"
            [key]="item.key"
            [description]="item.description"
            [label]="item.label"
            [icon]="item.icon"
            [progress]="item.progress"
            [failed]="item.failed"
            [color]="item.color"
            [canDelete]="item.canDelete"
            (itemClicked)="itemSelected?.emit(item)"
            (itemDeleted)="itemDeleted?.emit(item)"
          />
        }
      } @empty {
        <tealui-list-item
            [size]="size()"
            readonly="tue"
            key="empty"
            [description]="emptyDescription()"
            [label]="emptyText()"
            [progress]="false"
            icon="monoDocumentEmpty"
            color="grey-dashed"
        />
      }
    </div>
  `,
  imports: [CommonModule, TealUISpinnerComponent, TealUIListItemComponent, TealUIListItemSkeletonComponent],
})
export class TealUIListComponent {
  /**
   * The size of the list items.
   */
  size = input<ListProps['size']>('medium');

  /**
   * The text shown when the list is empty.
   */
  emptyText = input<string>('No items found.');

  /**
   * The description text when the list is empty.
   */
  emptyDescription = input<string>();

  /**
   * The loading state of the list.
   */
  loading = input<boolean>(false);

  /**
   * The number of loading items to show.
   */
  loadingCount = input<number>(3);

  /**
   * The readonly state of the list.
   */
  readonly = input<boolean>(false);

  /**
   * The disabled state of the list.
   */
  disabled = input<boolean>(false);

  /**
   * The list items.
   */
  items = input.required<ListItems>();

  /**
   * The selected item.
   */
  selectedItem = input<keyof ListItem['key'] | null>(null);

  /**
   * Emit when an item is selected.
   */
  itemSelected = output<ListItem>();

  /**
   * Emit when an item is deleted.
   */
  itemDeleted = output<ListItem>();

  //
  protected emptyItem = computed(() => {
    return {
      key: 'empty',
      label: this.emptyText(),
      description: this.emptyDescription(),
      disabled: true,
    } as ListItem;
  });

  protected _items = computed(() => {
    if (this.loading()) {
      return new Array(this.loadingCount()).fill(0).map(
        (_, i) =>
          ({
            key: i,
            label: '',
            description: '',
            disabled: true,
          }) as ListItem,
      );
    }

    return this.items();
  });

  /**
   * Gets the classes for the list.
   */
  @HostBinding('class') get classes(): string {
    return ListVariance({});
  }
}
