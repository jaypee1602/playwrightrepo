import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import { TealUISpinnerComponent } from '@teal-ui';

const meta: Meta<TealUISpinnerComponent> = {
  title: 'Atomic/Spinner',
  component: TealUISpinnerComponent,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/tvCJPaWUSNMeRc0CQHapuc/%F0%9F%93%90-UI-Kit?node-id=1105-3536',
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['4', '5', '6', '7', '16'],
      description: 'The size of the spinner.',
    },
    animated: {
      control: 'boolean',
      description: 'Whether the spinner is animated.',
      if: {
        arg: 'progress',
        exists: false,
      },
    },
    progress: {
      control: 'number',
      description: 'The progress of the spinner.',
    },
    failed: {
      control: 'boolean',
      description: 'Whether the spinner has failed.',
    },
  },
  args: {
    animated: true,
  },
};

export default meta;

type Story = StoryObj<TealUISpinnerComponent>;

export const Spinner: Story = {
  args: {
    animated: true,
  },
};

export const Progress: Story = {
  argTypes: {},
  args: {},
  render: (args) => ({
    props: args,
    template: `
          <div class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-8">
              <tealui-spinner ${argsToTemplate({ ...args, progress: undefined })} progress="0" />
              <tealui-spinner ${argsToTemplate({ ...args, progress: undefined })} progress="0.5" />
              <tealui-spinner ${argsToTemplate({ ...args, progress: undefined })} progress="1.0" />
              <tealui-spinner ${argsToTemplate({ ...args, progress: undefined })} progress="1.0" failed="true" />
          </div>
          `,
  }),
};

export const Sizes: Story = {
  argTypes: {},
  args: {},
  render: (args) => ({
    props: args,
    template: `
          <div class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-8">
              <tealui-spinner ${argsToTemplate({ ...args, size: undefined })} size="4" />
              <tealui-spinner ${argsToTemplate({ ...args, size: undefined })} size="5" />
              <tealui-spinner ${argsToTemplate({ ...args, size: undefined })} size="6" />
              <tealui-spinner ${argsToTemplate({ ...args, size: undefined })} size="7" />
              <tealui-spinner ${argsToTemplate({ ...args, size: undefined })} size="16" />
          </div>
          `,
  }),
};
