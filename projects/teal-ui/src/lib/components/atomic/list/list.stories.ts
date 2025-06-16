import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import { fn } from '@storybook/test';
import { TealUIListComponent } from '@teal-ui';
import { ListItem } from './list.interface';

const meta: Meta<TealUIListComponent> = {
  title: 'Atomic/List',
  component: TealUIListComponent,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/tvCJPaWUSNMeRc0CQHapuc/%F0%9F%93%90-UI-Kit?node-id=755-1246&t=e7jlMiqoc0TwojqI-1',
    },
  },
  argTypes: {
    items: {
      control: 'object',
      description: 'The list items.',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the list is loading.',
    },
    readonly: {
      control: 'boolean',
      description: 'Whether the list is readonly.',
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
      description: 'The size of the list items.',
    },
    itemSelected: {
      action: 'itemSelected',
      description: 'Emitted when an item is selected.',
    },
    itemDeleted: {
      action: 'itemDeleted',
      description: 'Emitted when an item is deleted.',
    },
  },
  args: {
    loading: false,
    size: 'medium',
    items: [
      {
        key: 'item1',
        label: 'Item 1',
        description: 'Description 1',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
      },
      {
        key: 'item2',
        label: 'Item 2',
        description: 'Description 2',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
      },
      {
        key: 'item3',
        label: 'Item 3',
        description: 'Description 3',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
      },
    ],
    itemDeleted: fn(),
    itemSelected: fn(),
  },
  render: (args) => ({
    props: args,
    template: `
        <div class="tw-w-[476px] tw-flex tw-flex-col tw-items-stretch tw-gap-2">
            <tealui-list class="" ${argsToTemplate(args)} />
        </div>
        `,
  }),
};

export default meta;

type Story = StoryObj<TealUIListComponent>;

export const Default: Story = {
  args: {},
};

export const Size: Story = {
  args: {},
  render: (args) => {
    return {
      props: args,
      template: `
            <div class="tw-w-[476px] tw-flex tw-flex-row tw-items-stretch tw-gap-8">
                <tealui-list ${argsToTemplate({ ...args, size: undefined })} size="small" />
                <tealui-list ${argsToTemplate({ ...args, size: undefined })} size="medium" />
            </div>
        `,
    };
  },
};

export const Empty: Story = {
  args: {
    items: [],
  },
};

export const Loading: Story = {
  args: {
    loading: true,
  },
};

const StatesItems: ListItem[] = [
  {
    key: 'default',
    label: 'Default',
    description: 'A deletable item with a icon',
    icon: 'monoDocument',
    disabled: false,
    canDelete: true,
  },
  {
    key: 'disbaled',
    label: 'Disbaled',
    description: 'A disabled item',
    icon: 'monoDocument',
    disabled: true,
    canDelete: true,
  },
  {
    key: 'Unmutal',
    label: 'Unmutal',
    description: 'An unmutal item',
    icon: 'monoDocument',
    disabled: false,
    readonly: true,
  },
  {
    key: 'item4',
    label: 'Upload',
    description: 'Init upload a file',
    icon: 'monoDocument',
    progress: 0,
  },
  {
    key: 'item4',
    label: 'Uploading',
    description: 'During uploading a file',
    icon: 'monoDocument',
    progress: 0.4,
  },
  {
    key: 'item4',
    label: 'Complete',
    description: 'Complete upload a file',
    icon: 'monoDocument',
    progress: 1,
  },
  {
    key: 'item4',
    label: 'Failed',
    description: 'Failing upload a file',
    icon: 'monoDocument',
    progress: 1,
    failed: true,
  },
];

export const ItemStates: Story = {
  args: {
    items: StatesItems,
  },
};

export const ItemColors: Story = {
  args: {
    items: [
      {
        key: 'item1',
        label: 'Default',
        description: 'A deletable item with a icon',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
        color: 'primary',
      },
      {
        key: 'item1',
        label: 'Grey',
        description: 'A deletable item with a icon',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
        color: 'grey',
      },
      {
        key: 'item2',
        label: 'Warning',
        description: 'A item with warning color',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
        color: 'warning',
      },
      {
        key: 'item3',
        label: 'Warning',
        description: 'A item with danger color',
        icon: 'monoDocument',
        disabled: false,
        canDelete: true,
        color: 'danger',
      },
    ],
  },
};
