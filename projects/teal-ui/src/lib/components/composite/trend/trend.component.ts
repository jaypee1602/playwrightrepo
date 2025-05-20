import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, HostBinding, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { monoArrowRight, monoArrowRightDown, monoArrowRightUp } from '@ng-icons/mono-icons';
import { trendVariance } from './trend.variance';

@Component({
  standalone: true,
  selector: 'tealui-trend',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ monoArrowRightUp, monoArrowRightDown, monoArrowRight })],
  template: `
    <ng-icon [name]="icon()" class="!tw-h-4 !tw-w-4" />
    @for (text of text(); track text) {
      <span
        class="tw-px-1 tw-border-y-0 tw-border-l-0 tw-border-r last:tw-border-r-0 tw-border-r-teal-grey-300 tw-border-solid"
        >{{ text }}</span
      >
    }
  `,
})
export class TealUITrendComponent {
  text = input.required<string[]>();
  trend = input<'UP' | 'DOWN' | 'STAGNATING'>('UP');
  positive = input<'UP' | 'DOWN'>('UP');

  @HostBinding('class')
  get hostClasses(): string {
    return trendVariance({
      trend: this.trend(),
      positive: this.positive(),
    });
  }

  protected icon = computed(() => {
    const trend = this.trend();
    if (trend === 'UP') return 'monoArrowRightUp';
    if (trend === 'DOWN') return 'monoArrowRightDown';
    return 'monoArrowRight';
  });
}
