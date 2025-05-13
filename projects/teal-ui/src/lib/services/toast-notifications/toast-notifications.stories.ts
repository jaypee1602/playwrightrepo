import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';

import {
  TealUIButtonComponent,
  TealUIToastComponent,
  ToastNotificationsComponent,
  ToastNotificationsService,
} from '@teal-ui';

@Component({
  selector: 'tealui-toast-notification-trigger',
  template: `<tealui-button (click)="addToast()">Add Toast</tealui-button>`,
})
class ToastNotificationTriggerComponent {
  constructor(private toastNotificationsService: ToastNotificationsService) {}

  addToast() {
    this.toastNotificationsService.addToast({
      type: 'info',
      title: 'Toast Title',
      message: 'Toast Message',
    });
  }
}

const meta: Meta<ToastNotificationsComponent> = {
  title: 'Services/Toasts',
  component: ToastNotificationsComponent,
  decorators: [
    moduleMetadata({
      declarations: [ToastNotificationTriggerComponent],
      imports: [CommonModule, BrowserAnimationsModule, TealUIButtonComponent, TealUIToastComponent],
    }),
  ],
  render: () => ({
    template: `
            <div>
                <tealui-toast-notifications />
                <tealui-toast-notification-trigger />
            </div>
        `,
  }),
};

export default meta;

type Story = StoryObj<ToastNotificationsService>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    await userEvent.click(canvas.getByRole('button'));

    // List should be visible
    expect(within(root).getByRole('alert')).toBeDefined();
  },
};
