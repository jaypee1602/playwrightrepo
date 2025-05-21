import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { userEvent, expect, within } from '@storybook/test';
import { TealUIButtonComponent, TealUIPopoverComponent } from '@teal-ui';

@Component({
  selector: 'tealui-storybook-popover',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <ul role="listbox">
      <li>Lorem Ipsum</li>
      <li>Lorem Ipsum</li>
      <li>Lorem Ipsum</li>
      <li>Lorem Ipsum</li>
    </ul>
  `,
})
export class StorybookPopoverComponent {}

@Component({
  selector: 'tealui-storybook-popover-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TealUIButtonComponent, TealUIPopoverComponent, StorybookPopoverComponent],
  template: `
    <tealui-popover [contentClass]="contentClass" (close)="handlePopoverClose($event)">
      <tealui-button>Click Me!</tealui-button>
    </tealui-popover>
  `,
})
export class StorybookPopoverButtonComponent {
  contentClass = StorybookPopoverComponent;

  handlePopoverClose(value: string): void {
    // eslint-disable-next-line no-console
    console.log('Popover closed with value:', value);
  }
}

const meta: Meta<TealUIPopoverComponent<void>> = {
  title: 'Atomic/Popover',
  component: TealUIPopoverComponent,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    moduleMetadata({
      imports: [StorybookPopoverButtonComponent],
    }),
  ],
  argTypes: {},
  render: (args) => ({
    props: args,
    template: `
      <tealui-storybook-popover-button />
    `,
  }),
};

export default meta;
type Story = StoryObj<TealUIPopoverComponent<void>>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    await userEvent.click(canvas.getByRole('button'));

    // List should be visible
    expect(within(root).getByRole('listbox')).toBeDefined();
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);

    // click backdrop
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);
  },
};
