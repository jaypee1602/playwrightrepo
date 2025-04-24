import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import { DateFilterMenuConfig, MultiFilterMenuConfig, NumberFilterMenuConfig, StringFilterMenuConfig, TealUIFilterMenuComponent } from '@teal-ui';
import { SelectFilterMenuConfig } from './filters/select-filter.component';

const NumberConfig = new NumberFilterMenuConfig({
    min: 0,
    max: 100,
    onReset: () => {
        console.log('reset');
    }
});

const StringConfig = new StringFilterMenuConfig({
    onReset: () => {
        console.log('reset');
    }
});

const DateConfig = new DateFilterMenuConfig({
    onReset: () => {
        console.log('reset');
    }
});


const SelectConfig = new SelectFilterMenuConfig({
    searchable: true,
    multiple: true,
    options: {
        option1: 'Option 1',
        option2: 'Option 2',
        option3: 'Option 3',
        option4: 'Option 4',
        option5: 'Option 5',
    },
    onReset: () => {
        console.log('reset');
    }
});

const BooleanConfig = new SelectFilterMenuConfig({
    options: {
        true: 'True',
        false: 'False',
    },
    onReset: () => {
        console.log('reset');
    }
});

const MultiConfig = new MultiFilterMenuConfig({
    filters: [
        {
            title: 'Number',
            filter: NumberConfig
        },
        {
            title: 'String',
            filter: StringConfig
        },
        {
            title: 'Date',
            filter: DateConfig
        },
        {
            title: 'Select',
            filter: SelectConfig
        },
        {
            title: 'Boolean',
            filter: BooleanConfig
        }
    ]
});

const meta: Meta<TealUIFilterMenuComponent<MultiFilterMenuConfig>> = {
    title: 'Composite/Filter Menu',
    component: TealUIFilterMenuComponent<MultiFilterMenuConfig>,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        filter: {
            control: {
                type: 'object',
            },
            description: 'The configuration object for the filter menu.',
        },
        change: { action: 'change' },
    },
    args: {
        filter: MultiConfig,
    },
    render: (args) => {
        return ({
            props: args,
            template: `<tealui-filter-menu ${argsToTemplate(args)} />`,
        })
    },
    // play: async ({ args, canvasElement }) => {

    // },
};

export default meta;

type Story = StoryObj<TealUIFilterMenuComponent<MultiFilterMenuConfig>>;

export const Multi: Story = {
    args: {
        filter: MultiConfig,
    },
};

export const Number: Story = {
    args: {
        filter: NumberConfig,
    },
};

export const Text: Story = {
    args: {
        filter: StringConfig,
    },
};

export const Date: Story = {
    args: {
        filter: DateConfig,
    },
};

export const Boolean: Story = {
    args: {
        filter: BooleanConfig,
    },
};

export const Select: Story = {
    args: {
        filter: SelectConfig,
    },
};
