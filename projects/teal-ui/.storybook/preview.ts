import type { Preview } from '@storybook/angular';
import { setCompodocJson } from '@storybook/addon-docs/angular';

// use the documentation from the compodoc generated json file
import docJson from '../documentation.json';
setCompodocJson(docJson);

const preview: Preview = {
  parameters: {
    darkMode: {
      darkClass: 'tw-dark',
      lightClass: 'tw-light',
      classTarget: 'body',
      stylePreview: true,
    }
  }
};

export default preview;
