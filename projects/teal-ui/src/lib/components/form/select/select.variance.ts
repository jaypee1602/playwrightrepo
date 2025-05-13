import { cva, VariantProps } from 'class-variance-authority';

export const hostVariance = cva(
  [
    'tealui-select',
    'tw-relative',
    'tw-border tw-border-solid tw-rounded-lg',
    'tw-p-[0.21rem]',
    'tw-flex tw-gap-[0.21rem] tw-items-center',
    'tw-text-sm',
    'placeholder:tw-text-teal-grey-700',
  ],
  {
    variants: {
      disabled: {
        false: ['tw-text-teal-900 tw-cursor-pointer'],
        true: ['tw-cursor-not-allowed tw-border-status-disabled-text tw-text-status-disabled-text'],
      },
      error: {
        false: [],
        true: [],
      },
      ghost: {
        false: [],
        true: ['!tw-border-transparent'],
      },
      background: {
        false: ['tw-bg-inherit'],
        true: ['tw-bg-white'],
        grey: ['tw-bg-teal-grey-100'],
        blue: ['tw-bg-blueberry-100'],
      },
    },
    compoundVariants: [
      {
        ghost: false,
        error: true,
        disabled: false,
        class: 'tw-border-tomato-600 hover:tw-border-tomato-400 has-[:focus]:tw-border-tomato-500',
      },
      {
        ghost: false,
        error: false,
        disabled: false,
        class: 'tw-border-teal-900 hover:tw-border-teal-700 has-[:focus]:tw-border-teal-800',
      },
      {
        ghost: true,
        error: true,
        disabled: false,
        class: 'tw-text-tomato-600',
      },
    ],
    defaultVariants: {
      disabled: false,
      ghost: false,
      error: false,
      background: false,
    },
  },
);

export const inputVariance = cva(
  [
    'tw-flex-1 tw-inline tw-py-2 tw-pl-2 tw-pr-0',
    '!tw-outline-none !tw-border-none',
    'tw-bg-transparent tw-text-inherit',
    'tw-cursor-[inherit] focus:tw-cursor-text',
    'tw-appearance-none',
  ],
  {
    variants: {},
    defaultVariants: {},
  },
);

export const clearVariance = cva([], {
  variants: {
    canClear: {
      false: ['!tw-opacity-0 !pointer-events-none !tw-cursor-default'],
      true: [],
    },
    hideClear: {
      false: [],
      true: ['!tw-hidden'],
    },
  },
  defaultVariants: {
    hideClear: false,
  },
});

export const labelVariance = cva(
  ['tw-absolute tw-text-xs -tw-top-2 tw-left-2', 'tw-px-1', 'tw-bg-inherit', 'tw-select-none'],
  {
    variants: {
      disabled: {
        false: [],
        true: ['tw-text-status-disabled-text'],
      },
      error: {
        false: [],
        true: ['tw-text-tomato-600'],
      },
    },
    defaultVariants: {},
  },
);

export const hintVariance = cva(
  [
    'tw-text-xs tw-select-none',
    'tw-min-h-4 tw-px-2 tw-pt-0.5',
    'tw-flex tw-flex-row tw-items-center tw-justify-start tw-gap-1',
  ],
  {
    variants: {
      error: {
        false: ['tw-text-teal-grey-900'],
        true: ['tw-text-tomato-600'],
      },
    },
    defaultVariants: {},
  },
);

export type SelectProps = VariantProps<typeof hostVariance>;
