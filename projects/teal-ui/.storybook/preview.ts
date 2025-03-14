import type { Preview } from '@storybook/angular';
import { setCompodocJson } from '@storybook/addon-docs/angular';

// use the documentation from the compodoc generated json file
import docJson from '../documentation.json';
setCompodocJson(docJson);

const preview: Preview = {
  // argTypes: {
  //   theme: {
  //     control: {
  //       type: 'select',
  //       options: ['light', 'dark'],
  //     },
  //   },
  // },
  // args: { theme: 'light' },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
