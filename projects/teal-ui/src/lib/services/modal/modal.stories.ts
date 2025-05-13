import { argsToTemplate, Meta, moduleMetadata, StoryObj } from '@storybook/angular';

import { TealUIButtonComponent, TealUIModalService } from '@teal-ui';
import { OverlayModule } from '@angular/cdk/overlay';
import { PortalModule } from '@angular/cdk/portal';
import { CommonModule } from '@angular/common';

import { StorybookModalButtonComponent, StorybookModalComponent } from './stories/modal.story';
import { StorybookFormModalButtonComponent, StorybookFormModalComponent } from './stories/form-modal.story';
import { StorybookDangerModalButtonComponent, StorybookDangerModalComponent } from './stories/danger.story';

const meta: Meta<TealUIModalService> = {
  title: 'Services/Modal',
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
        StorybookModalButtonComponent,
        StorybookModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};

export default meta;

export const Default: StoryObj<StorybookModalButtonComponent> = {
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
        StorybookModalButtonComponent,
        StorybookModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};

export const Danger: StoryObj<StorybookModalButtonComponent> = {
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
        StorybookDangerModalButtonComponent,
        StorybookDangerModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};

export const Form: StoryObj<StorybookFormModalButtonComponent> = {
  render: (args) => ({
    props: args,
    template: `<tealui-storybook-form-modal-button ${argsToTemplate(args)} />`,
  }),
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        OverlayModule,
        PortalModule,
        StorybookFormModalButtonComponent,
        StorybookFormModalComponent,
        TealUIButtonComponent,
      ],
      providers: [TealUIModalService],
    }),
  ],
};
