import { cva, VariantProps } from 'class-variance-authority';

export const modalVariance = cva(
  'tw-w-full tw-max-h-[80%] tw-flex tw-flex-col tw-bg-white tw-rounded-lg tw-m-2 tw-shadow',
  {
    variants: {
      size: {
        sm: 'sm:tw-max-w-sm tw-p-6',
        md: 'sm:tw-max-w-md md:tw-max-w-lg tw-p-6',
        lg: 'sm:tw-max-w-lg md:tw-max-w-xl lg:tw-max-w-4xl tw-p-8',
        xl: 'sm:tw-max-w-xl md:tw-max-w-2xl lg:tw-max-w-6xl xl:tw-max-w-7xl tw-p-8',
        full: 'tw-w-screen tw-h-screen tw-m-4 tw-p-8',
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
