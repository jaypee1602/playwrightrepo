import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { monoArrowDown, monoArrowUp, monoSort } from '@ng-icons/mono-icons';
import { cva, VariantProps } from 'class-variance-authority';

const sortCva = cva('', {
  variants: {
    active: {
      false: [],
      true: ['tealui-sort__arrow--active'],
    },
  },
});

export type SortProps = VariantProps<typeof sortCva>;

export enum TealUISort {
  Ascending = 'Ascending',
  Descending = 'Descending',
}

@Component({
  selector: 'tealui-sort',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIcon],
  viewProviders: [provideIcons({ monoSort, monoArrowUp, monoArrowDown })],
  host: {
    class: 'tw-cursor-pointer tw-flex tw-items-center tw-justify-center tw-gap-1',
  },
  template: `
    <ng-content></ng-content>
    <ng-icon [class]="arrowCss" [name]="iconName" />
  `,
})
export class TealUISortComponent {
  public sortDirection = input<TealUISort | undefined | null>(TealUISort.Ascending);
  public active = input<SortProps['active']>(false);
  public sortChanged = output<TealUISort>();

  @HostListener('click', ['$event'])
  onSort() {
    const dir = this.sortDirection() === TealUISort.Ascending ? TealUISort.Descending : TealUISort.Ascending;
    this.sortChanged.emit(dir);
  }

  get iconName() {
    if (!this.active()) return 'monoSort';
    return this.sortDirection() === TealUISort.Ascending ? 'monoArrowUp' : 'monoArrowDown';
  }

  get arrowCss() {
    return sortCva({
      active: this.active(),
    });
  }
}
