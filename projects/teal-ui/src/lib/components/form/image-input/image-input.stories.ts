import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { argsToTemplate, type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIImageInputComponent } from '@teal-ui';

const meta: Meta<TealUIImageInputComponent> = {
  title: 'Form/Image Input',
  component: TealUIImageInputComponent,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    ghost: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the input is ghost mode',
    },
    value: {
      control: { type: 'text' },
      description: 'The value of the input',
    },
    clearable: {
      control: { type: 'boolean' },
      defaultValue: true,
      description: 'If the input is clearable',
    },
    readonly: {
      control: { type: 'boolean' },
      defaultValue: true,
      description: 'If the input is readonly',
    },
    error: {
      control: { type: 'text' },
      defaultValue: '',
      description: 'If the input has an error',
    },
    icon: {
      control: { type: 'text' },
      description: 'icon for the input',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text for the input',
    },
    progress: {
      control: { type: 'number' },
      description: 'Progress of the input',
    },
    loading: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the input is loading',
    },
    changed: { action: 'changed' },
  },
  args: {
    class: 'tw-w-96',
    placeholder: 'Drag the files here or click here to select files',
    clearable: false,
    changed: fn(),
  },
  render: (args) => ({
    props: args,
    template: `<tealui-image-input ${argsToTemplate(args)} />`,
  }),
};

export default meta;

type Story = StoryObj<TealUIImageInputComponent>;

export const Default: Story = {
  args: {
  },
};

export const WithValue: Story = {
  args: {
    value: 'https://picsum.photos/1200/700',
  },
};

export const Readonly: Story = {
  args: {
    value: 'https://picsum.photos/1200/700',
    readonly: true,
  },
};

export const Clearable: Story = {
  args: {
    value: 'https://picsum.photos/1200/700',
    clearable: true,
  },
};
