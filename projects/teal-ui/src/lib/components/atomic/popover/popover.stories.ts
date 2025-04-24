import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { argsToTemplate, Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { TealUIButtonComponent, TealUIPopoverComponent } from '@teal-ui';

@Component({
    selector: 'storybook-popover',
    standalone: true,
    imports: [CommonModule],
    template: `
    <ul>
        <li>Lorem Ipsum</li>
        <li>Lorem Ipsum</li>
        <li>Lorem Ipsum</li>
        <li>Lorem Ipsum</li>
    </ul>
  `
})
export class StorybookPopoverComponent {}

@Component({
    selector: 'storybook-popover-button',
    standalone: true,
    imports: [CommonModule, TealUIButtonComponent, TealUIPopoverComponent, StorybookPopoverComponent],
    template: `
      <tealui-popover [contentClass]="contentClass" (close)="handlePopoverClose($event)">
          <tealui-button>Click Me!</tealui-button>
      </tealui-popover>
    `,
})
export class StorybookPopoverButton {
    contentClass = StorybookPopoverComponent;

    handlePopoverClose(value: string): void {
      console.log('Popover closed with value:', value);
    }
}

const meta: Meta<TealUIPopoverComponent<void>> = {
  title: 'Atomic/Popover',
  component: TealUIPopoverComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [StorybookPopoverButton],
    }),
  ],
  argTypes: {
  },
  render: (args) => ({
    props: args,
    template: `
      <storybook-popover-button />
    `,
  }),
};

export default meta;
type Story = StoryObj<TealUIPopoverComponent<void>>;

export const Default: Story = {
  // play: async ({ args, canvasElement }) => {
  //   const canvas = within(canvasElement);

  //   // check if the popover is closed
  //   expect(canvasElement.querySelector('.tealui-popover-panel')).toBeNull();

  //   // click the trigger
  //   await userEvent.click(canvas.getByTestId('popover-trigger'));

  //   // check if the popover is open
  //   expect(canvasElement.querySelector('.tealui-popover-panel')).not.toBeNull();

  //   // click outside
  //   await userEvent.click(canvasElement.parentElement);

  //   // check if the popover is closed
  //   expect(canvasElement.querySelector('.tealui-popover-panel')).toBeNull();
  // },
};
