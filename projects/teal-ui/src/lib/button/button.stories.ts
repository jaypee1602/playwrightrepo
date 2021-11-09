import { boolean, select, text } from '@storybook/addon-knobs';
import { ButtonComponent } from './button.component';

export default {
  title: 'Button',
  component: ButtonComponent,
};

export const Default = () => ({
  component: ButtonComponent,
  props: {
    text: text('text', 'Click Button!'),
    type: text('type', 'button'),
    buttonClass: select(
      'buttonClass',
      {
        primary: 'primary',
        secondary: 'secondary',
        tertiary: 'tertiary',
        negative: 'negative',
        ghost: 'ghost',
      },
      'primary',
    ),
    size: select(
      'size',
      {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
      },
      'medium',
    ),
    disabled: boolean('disabled', false),
  },
});
