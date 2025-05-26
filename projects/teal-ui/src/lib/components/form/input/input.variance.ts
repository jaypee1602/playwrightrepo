import { cva, VariantProps } from 'class-variance-authority';

export const hostVariance = cva(
  [
    'tealui-input',
    'tw-relative',
    'tw-border tw-border-solid tw-rounded-lg tw-bg-white',
    'tw-p-[0.21rem]',
    'tw-flex tw-gap-[0.21rem] tw-items-center',
    'tw-text-sm',
    'placeholder:tw-text-teal-grey-700',
  ],
  {
    variants: {
      disabled: {
        false: ['tw-text-teal-900 tw-cursor-text'],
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
        null: ['tw-bg-inherit'],
        false: ['tw-bg-inherit'],
        true: ['tw-bg-white'],
        grey: ['tw-bg-teal-grey-100'],
        blue: ['tw-bg-blueberry-100'],
      },
      label: {
        null: [],
        false: [],
        true: ['tw-mt-2'],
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
    },
  },
);

export const inputVariance = cva(
  [
    'tw-flex-1 tw-inline tw-pl-2 tw-pr-0',
    '!tw-outline-none !tw-border-none',
    'tw-bg-transparent tw-text-inherit',
    'tw-cursor-[inherit]',
    'tw-appearance-none',
  ],
  {
    variants: {
      height: {
        small: ['tw-py-1.5'],
        medium: ['tw-py-2'],
        large: ['tw-py-3'],
      },
    },
    defaultVariants: {
      height: 'medium',
    },
  },
);

export const clearVariance = cva([], {
  variants: {
    canClear: {
      false: ['!tw-opacity-0 !pointer-events-none !tw-cursor-default'],
      true: [],
    },
  },
  defaultVariants: {},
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

export type InputProps = VariantProps<typeof hostVariance>;
export type InputInputProps = VariantProps<typeof inputVariance>;
