import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostBinding,
  HostListener,
  input,
  output,
} from '@angular/core';
import { ListItemProps, ListItemVariance } from './list.variance';
import { TealUIButtonComponent } from '../button/button.component';
import { TealUIIconComponent } from '../icon/icon.component';
import { TealUISkeletonComponent } from '../skeleton/skeleton.component';
import { TealUISpinnerComponent } from '../spinner/spinner.component';

@Component({
  selector: 'tealui-list-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    TealUIButtonComponent,
    TealUIIconComponent,
    TealUISkeletonComponent,
    TealUISpinnerComponent,
  ],
  host: {
    class: 'tw-relative tw-select-none tw-min-h-8',
    '[attr.data-key]': 'key()',
    '[attr.data-readonly]': 'readonly()',
  },
  template: `
    @if (icon() && !hasProgress()) {
      <tealui-icon [name]="icon()" class="!tw-h-5 !tw-w-5 !tw-fill-inherit" />
    }

    @if (hasProgress()) {
      <tealui-spinner [size]="size() !== 'small' ? '5' : '4'" [progress]="progress()" [failed]="failed()" />
    }

    <div class="tw-flex-1 tw-flex tw-flex-col tw-py-2 tw-gap-1">
      <span class="tw-text-sm tw-font-normal tw-leading-none tw-select-none">
        {{ label() }}
      </span>

      @if (showDescription()) {
        <span class="tw-text-xs tw-font-normal tw-leading-none tw-select-none">
          {{ description() }}
        </span>
      }
    </div>

    @if (canDelete()) {
      <tealui-button
        class="icon-only"
        color="secondary"
        ghost="true"
        [disabled]="disabled()"
        (click)="handleDelete($event)"
        icon="matClose"
      />
    }
  `,
})
export class TealUIListItemComponent {
  key = input.required<string>();

  /**
   * The size of the list items.
   */
  size = input<ListItemProps['size']>('medium');

  /**
   * The label of the list item.
   */
  description = input<string>();

  /**
   * The value of the list item.
   */
  label = input.required<string>();

  /**
   * The icon of the list item.
   */
  icon = input<string>();

  /**
   * The loading state of the item.
   */
  loading = input<boolean>(false);

  /**
   * The loading state of the item.
   */
  progress = input.required<number | boolean | null>();

  /**
   *
   */
  failed = input<boolean>(false);

  /**
   * The readonly state of the item.
   */
  readonly = input<boolean>(false);

  /**
   * The disabled state of the item.
   */
  disabled = input<boolean>(false);

  /**
   *
   */
  canDelete = input<boolean>(false);

  /**
   * Whether the list item can deleted.
   */
  color = input<ListItemProps['color']>('grey');

  /**
   * Emit when an item is selected.
   */
  itemClicked = output<void>();

  /**
   * Emit when an item is deleted.
   */
  itemDeleted = output<void>();

  hasProgress = computed(() => {
    const progress = this.progress();
    return progress !== undefined && progress !== null && progress !== false;
  });

  protected handleDelete(e: MouseEvent) {
    e.stopPropagation();
    if (this.disabled()) return;
    this.itemDeleted.emit();
  }

  @HostListener('click', ['$event'])
  protected handleClick() {
    if (this.disabled() || this.readonly()) return;
    this.itemClicked.emit();
  }

  protected showDescription = computed(() => {
    if (this.size() === 'small') return false;
    return !!this.description();
  });

  /**
   * Gets the classes for the item.
   */
  @HostBinding('class') get classes(): string {
    return ListItemVariance({
      color: this.failed() ? 'danger' : this.color(),
      disabled: this.disabled(),
      readonly: this.readonly(),
      loading: this.loading(),
      size: this.size(),
    });
  }
}
