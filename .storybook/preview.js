import { setCompodocJson } from "@storybook/addon-docs/angular";
import docJson from "../docs/teal-ui/compodoc/documentation.json";
import { withKnobs } from '@storybook/addon-knobs';
setCompodocJson(docJson);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  docs: { inlineStories: true },
  decorators: [
    withKnobs
  ]
}

