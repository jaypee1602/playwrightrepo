// import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';
// import { fn, within } from '@storybook/test';

// import { TealUIInputComponent } from '@teal-ui';

// const meta: Meta<TealUIInputComponent> = {
//     title: 'Atomic/Input',
//     component: TealUIInputComponent,
//     tags: ['autodocs'],
//     parameters: {
//         layout: 'centered',
//     },
//     argTypes: {
//         disabled: {
//             control: { type: 'boolean' },
//             defaultValue: false,
//             description: 'If the input is disabled',
//         },
//         ghost: {
//             control: { type: 'boolean' },
//             defaultValue: false,
//             description: 'If the input is ghost mode',
//         },
//         value: {
//             control: { type: 'text' },
//             description: 'The value of the input',
//         },
//         clearable: {
//             control: { type: 'boolean' },
//             defaultValue: false,
//             description: 'If the input is clearable',
//         },
//         onChange: { action: 'onChange' },
//     },
//     args: {
//         ghost: false,
//         disabled: false,
//         onChange: fn(),
//     },
//     render: (args) => ({
//         props: args,
//         template: `
//       <tealui-input ${argsToTemplate(args)}>
//         Test
//       </tealui-input>
//     `,
//     }),
//     play: async ({ args, canvasElement }) => {
//         // const canvas = within(canvasElement);

//         // await userEvent.click(canvas.getByRole('input'));
//         // await waitFor(() => expect(args.click).toHaveBeenCalled());

//         // // jump away from the input to avoid focus on preview
//         // await userEvent.tab();
//     },
// };

// export default meta;

// type Story = StoryObj<TealUIInputComponent>;

// export const Default: Story = {
//     args: {

//     },
// };

// export const Disabled: Story = {
//     args: {
//         disabled: true,
//     },
//     play: async ({ canvasElement }) => {
//         const canvas = within(canvasElement);
//     },
// };

// export const Ghost: Story = {
//     args: {
//         ghost: true,
//     },
//     play: async ({ canvasElement }) => {
//         const canvas = within(canvasElement);
//     },
// };

// export const DisabledGhost: Story = {
//     args: {
//         disabled: true,
//         ghost: true
//     },
//     play: async ({ canvasElement }) => {
//         const canvas = within(canvasElement);
//     },
// };

// export const Clearable: Story = {
//     args: {
//         clearable: true,
//     },
//     play: async ({ canvasElement }) => {
//         const canvas = within(canvasElement);
//     },
// };
