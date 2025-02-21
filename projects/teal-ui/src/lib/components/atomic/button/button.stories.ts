import { action } from '@storybook/addon-actions';
import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';

import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Atomic/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['primary', 'secondary', 'danger', 'warning', 'ghost'],
      control: { type: 'select' },
      defaultValue: 'primary',
      description: 'Color of the button',
    },
    size: {
      options: ['small', 'medium', 'large'],
      control: { type: 'select' },
      defaultValue: 'medium',
      description: 'Size of the button',
    },
    disabled: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is disabled',
    },
    text: {
      control: { type: 'text' },
      description: 'Text content of the button',
    },
    type: {
      options: ['button', 'submit', 'reset'],
      control: { type: 'select' },
      defaultValue: 'button',
      description: 'Type of the button',
    },
    icon: {
      control: { type: 'text' },
      description: 'Icon to be displayed on the button as leading icon. if no text is provided, the icon will be centered',
    },
    trailingIcon: {
      control: { type: 'text' },
      description: 'Icon to be displayed on the button as trailing icon',
    },
  },
  args: {
    onClick: action('onClick'),
  },
};

type Story = StoryObj<ButtonComponent>;

export default meta;

export const Primary: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    text: 'Primary',
  },
  // play: async ({ canvasElement, args }) => {
  //   const element = within(canvasElement);
  //   await userEvent.click(element.getByText('Primary').parentElement);
  //   expect(args.onClick).toHaveBeenCalledWith(1);
  //   await userEvent.click(element.getByText('Primary').parentElement);
  //   expect(args.onClick).toHaveBeenCalledWith(1);
  // }
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
    size: 'medium',
    text: 'Secondary',
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
    size: 'medium',
    text: 'Danger',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
    size: 'medium',
    text: 'Warning',
  },
};

export const Ghost: Story = {
  args: {
    color: 'ghost',
    size: 'medium',
    text: 'Ghost',
  },
};

export const Small: Story = {
  args: {
    color: 'primary',
    size: 'small',
    text: 'Small',
  },
};

export const Large: Story = {
  args: {
    color: 'primary',
    size: 'large',
    text: 'Large',
  },
};

export const Disabled: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    text: 'Disabled',
    disabled: true,
  },
};

export const WithIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    text: 'With Leading Icon',
    icon: 'matPlus',
  },
};

export const IconOnly: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
    text: undefined,
  },
};


export const WithTrailingIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    text: 'With Trailing Icon',
    trailingIcon: 'matChevronRight',
  },
};

export const WithBothIcons: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    text: 'With both Icons',
    icon: 'matPlus',
    trailingIcon: 'matHelp',
  },
};


