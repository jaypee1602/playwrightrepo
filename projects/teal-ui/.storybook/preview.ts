import type { Preview } from '@storybook/angular';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import { themes } from '@storybook/theming';

// use the documentation from the compodoc generated json file
import docJson from '../documentation.json';
setCompodocJson(docJson);

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    darkMode: {
      dark: {
        ...themes.dark,
        class: 'tw-dark',
      },
      light: {
        ...themes.light,
        class: 'tw-light',
      },
      classTarget: 'body',
      stylePreview: true,
    }
  },
  tags: ['autodocs']
};

export default preview;
