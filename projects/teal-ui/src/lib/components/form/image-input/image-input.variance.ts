import { cva, VariantProps } from 'class-variance-authority';

export const ImageInputVariance = cva(
  [
    'tw-flex tw-flex-col tw-items-stretch tw-justify-stretch',
    'tw-rounded-lg tw-border tw-border-1',
    'tw-bg-center	tw-bg-no-repeat	tw-bg-cover',
    'tw-aspect-[12/7] tw-overflow-hidden',
    'tw-group',
    'tw-cursor-inherit',
  ],
  {
    variants: {
      color: {
        primary: ['tw-border-teal-850 tw-fill-teal-850 tw-text-teal-850'],
        danger: ['tw-border-tomato-700 tw-fill-tomato-700'],
        warning: ['tw-border-banana-600 tw-fill-banana-600'],
        grey: [' tw-border-teal-grey-800 tw-fill-teal-grey-800'],
      },
      ghost: {
        true: '!tw-border-transparent !tw-bg-transparent',
        false: '',
      },
      disabled: {
        true: '',
        false: '',
      },
      readonly: {
        true: [''],
        false: [''],
      },
      loading: {
        true: [],
        false: [],
      },
      error: {
        true: [],
        false: [],
      },
      empty: {
        true: ['tw-border-dashed'],
        false: ['tw-border-solid'],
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
        class: 'tw-cursor-inherit',
      },
    ],
    defaultVariants: {
      color: 'primary',
      loading: false,
      error: false,
      disabled: false,
      readonly: false,
      empty: true,
    },
  },
);

export const ImageInputOverlayVariance = cva(
  [
    'tw-bg-white/50',
    'tw-flex-1 tw-px-4 tw-py-8 tw-flex-col tw-items-center tw-justify-center tw-text-center',
  ],
  {
    variants: {
      error: {
        true: [],
        false: [],
      },
      readonly: {
        true: [],
        false: [],
      },
      empty: {
        true: [],
        false: [],
      },
      upload: {
        true: [],
        false: [],
      },
    },
    compoundVariants: [
      // can edit and not empty or error
      {
        empty: false,
        readonly: false,
        error: false,
        upload: false,
        class: 'tw-hidden group-hover:tw-flex group-hover:tw-backdrop-blur',
      },
      // can edit and empty
      {
        empty: true,
        readonly: false,
        class: 'tw-flex',
      },
      // upload
      {
        upload: true,
        class: 'tw-flex',
      },
      // error
      {
        error: true,
        class: 'tw-flex',
      },
      // readonly
      {
        readonly: true,
        class: '!tw-hidden',
      },
    ],
    defaultVariants: {},
  },
);

export type ImageInputProps = VariantProps<typeof ImageInputVariance>;
export type ImageInputOverlayProps = VariantProps<typeof ImageInputOverlayVariance>;
