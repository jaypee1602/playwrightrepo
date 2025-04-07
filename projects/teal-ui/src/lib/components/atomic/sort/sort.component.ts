import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { matArrowDownward, matArrowUpward } from '@ng-icons/material-icons/baseline';
import { cva, VariantProps } from 'class-variance-authority';

const sortCva = cva('tealui-sort__arrow', {
  variants: {
    active: {
      false: [],
      true: ['tealui-sort__arrow--active'],
    },
  },
});

export type SortProps = VariantProps<typeof sortCva>;

export interface TealUISort {
  sortDirection: string;
}

@Component({
  selector: 'tealui-sort',
  standalone: true,
  imports: [NgIcon],
  viewProviders: [provideIcons({ matArrowUpward, matArrowDownward })],
  templateUrl: 'sort.component.html',
  styleUrl: './sort.component.scss',
})
export class TealUISortComponent {
  @Input()
  public sortDirection = 'asc';

  @Input()
  public active: SortProps['active'] = false;

  @Output()
  public sortChanged = new EventEmitter<TealUISort>();

  onSort() {
    if (!this.active) {
      this.active = true;
    } else {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    }

    this.sortChanged.emit({
      sortDirection: this.sortDirection,
    });
  }

  get arrowCss() {
    return sortCva({
      active: this.active,
    });
  }
}
