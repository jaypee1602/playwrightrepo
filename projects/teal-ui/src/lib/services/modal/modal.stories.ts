import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';

import { TealUIButtonComponent, TealUIModalService } from '@teal-ui';
import { OverlayModule } from '@angular/cdk/overlay';
import { PortalModule } from '@angular/cdk/portal';
import { CommonModule } from '@angular/common';

import { StorybookModalButton, StorybookModalComponent } from './stories/modal.story';
import { StorybookFormModalButton, StorybookFormModalComponent } from './stories/form-modal.story';
import { StorybookDangerModalButton, StorybookDangerModalComponent } from './stories/danger.story';

const meta: Meta<TealUIModalService> = {
  title: 'Services/Modal',
  tags: ['autodocs'],
  component: TealUIModalService,
  render: (args) => ({
    props: args,
    template: `<storybook-modal-button></storybook-modal-button>`,
  }),
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        OverlayModule,
        PortalModule,
        StorybookModalButton,
        StorybookModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};

export default meta;

export const Default: StoryObj<StorybookModalButton> = {
  render: (args) => ({
    props: args,
    template: `<storybook-modal-button></storybook-modal-button>`,
  }),
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        OverlayModule,
        PortalModule,
        StorybookModalButton,
        StorybookModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};

export const Danger: StoryObj<StorybookModalButton> = {
  render: (args) => ({
    props: args,
    template: `<storybook-danger-modal-button></storybook-danger-modal-button>`,
  }),
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        OverlayModule,
        PortalModule,
        StorybookDangerModalButton,
        StorybookDangerModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};

export const Form: StoryObj<StorybookFormModalButton> = {
  render: (args) => ({
    props: args,
    template: `<storybook-form-modal-button></storybook-form-modal-button>`,
  }),
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        OverlayModule,
        PortalModule,
        StorybookFormModalButton,
        StorybookFormModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};
