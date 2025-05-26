import { cva, VariantProps } from 'class-variance-authority';

export const modalVariance = cva(
  'tw-w-full tw-max-h-[80%] tw-flex tw-flex-col tw-bg-white tw-rounded-lg tw-py-6 tw-pl-6 tw-pr-4 tw-m-2 tw-shadow',
  {
    variants: {
      size: {
        sm: 'sm:tw-max-w-sm',
        md: 'sm:tw-max-w-md md:tw-max-w-lg',
        lg: 'sm:tw-max-w-lg md:tw-max-w-xl lg:tw-max-w-4xl',
        xl: 'sm:tw-max-w-xl md:tw-max-w-2xl lg:tw-max-w-6xl xl:tw-max-w-7xl',
        full: 'tw-w-screen tw-h-screen tw-m-4',
      },
      color: {
        primary: ['primary'],
        danger: ['danger'],
        warning: ['warning'],
        grey: ['grey'],
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'primary',
    },
  },
);

export type ModalVarianceProps = VariantProps<typeof modalVariance>;
