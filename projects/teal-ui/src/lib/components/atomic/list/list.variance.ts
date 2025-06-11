import { cva, VariantProps } from 'class-variance-authority';

export const ListVariance = cva([], {
  variants: {
    size: {
      small: [''],
      medium: [''],
    },
  },
  defaultVariants: {
    size: 'small',
  },
});

export const ListItemVariance = cva(
  ['tw-flex tw-items-center tw-flex-row tw-gap-3', 'tw-rounded-lg tw-border tw-border-1'],
  {
    variants: {
      color: {
        primary: ['tw-border-solid tw-border-teal-850 tw-fill-teal-850'],
        danger: ['tw-border-solid tw-border-tomato-700 tw-fill-tomato-700'],
        warning: ['tw-border-solid tw-border-banana-600 tw-fill-banana-600'],
        grey: ['tw-border-solid tw-border-teal-grey-800 tw-fill-teal-grey-800'],
        'grey-dashed': [
          'tw-border-dashed tw-border-teal-grey-500 tw-fill-teal-grey-600 !tw-text-teal-grey-600',
        ],
      },
      disabled: {
        true: '',
        false: '',
      },
      readonly: {
        true: [''],
        false: [''],
      },
      size: {
        small: ['tw-py-0'],
        medium: ['tw-py-2'],
      },
      loading: {
        true: [],
        false: [],
      },
    },
    compoundVariants: [
      // Cursor
      {
        disabled: false,
        readonly: false,
        class: 'tw-cursor-pointer',
      },
      {
        disabled: true,
        readonly: false,
        class: 'tw-cursor-not-allowed',
      },
      {
        disabled: [false, true],
        readonly: true,
        class: 'tw-cursor-default',
      },
      //
      {
        size: 'small',
        loading: false,
        class: 'tw-px-2',
      },
      {
        size: 'small',
        loading: true,
        class: 'tw-px-0',
      },
      {
        size: 'medium',
        loading: false,
        class: 'tw-px-4',
      },
      {
        size: 'medium',
        loading: true,
        class: 'tw-px-12',
      },
    ],
    defaultVariants: {
      size: 'small',
      color: 'grey',
      loading: false,
      disabled: false,
      readonly: false,
    },
  },
);

export const ListItemSkeletonVariance = cva(
  ['tw-flex tw-items-stretch tw-justify-stretch tw-flex-row', 'tw-rounded-lg tw-overflow-hidden'],
  {
    variants: {
      size: {
        small: ['tw-h-8'],
        medium: ['tw-h-14'],
      },
    },
  },
);

export type ListProps = VariantProps<typeof ListVariance>;
export type ListItemProps = VariantProps<typeof ListItemVariance>;
export type ListItemSkeletonProps = VariantProps<typeof ListItemSkeletonVariance>;
