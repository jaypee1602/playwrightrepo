import { cva, VariantProps } from 'class-variance-authority';

export const trendVariance = cva(['tw-flex tw-flex-row tw-items-center tw-flex-nowrap', 'tw-text-xs'], {
  variants: {
    trend: {
      UP: '',
      DOWN: '',
      STAGNATING: '',
    },
    positive: {
      UP: '',
      DOWN: '',
    },
  },
  compoundVariants: [
    {
      trend: 'STAGNATING',
      class: 'tw-text-blueberry-500 tw-fill-blueberry-500',
    },
    {
      trend: 'UP',
      positive: 'UP',
      class: 'tw-text-kiwi-700 tw-fill-kiwi-700',
    },
    {
      trend: 'UP',
      positive: 'DOWN',
      class: 'tw-text-tomato-600 tw-fill-tomato-600',
    },
    {
      trend: 'DOWN',
      positive: 'UP',
      class: 'tw-text-tomato-600 tw-fill-tomato-600',
    },
    {
      trend: 'DOWN',
      positive: 'DOWN',
      class: 'tw-text-kiwi-700 tw-fill-kiwi-700',
    },
  ],
});
export type DateInputProps = VariantProps<typeof trendVariance>;
