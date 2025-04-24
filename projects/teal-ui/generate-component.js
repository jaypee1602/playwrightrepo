#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Get component name from command line arguments
const componentName = process.argv[2];

if (!componentName) {
    console.error('Please provide a component name');
    console.error('Example: node generate-component.js Popover');
    process.exit(1);
}

// Convert component name to different formats
const pascalCase = componentName; // Assuming input is already PascalCase like "Popover"
const kebabCase = pascalCase
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();

// Define the base directory
const baseDir = path.join('src', 'lib', 'components', 'atomic', kebabCase);

// Create the component directory if it doesn't exist
if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
    console.log(`Created directory: ${baseDir}`);
}

// HTML Template content
const htmlContent = ``;

// TypeScript component content
const tsContent = `import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tealui-${kebabCase}',
  templateUrl: './${kebabCase}.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class TealUI${pascalCase}Component implements OnInit {
  constructor() { }

  ngOnInit(): void {
    // Initialize component
  }
}
`;

// Storybook stories content
const storiesContent = `import { Meta, StoryObj } from '@storybook/angular';
import { TealUI${pascalCase}Component } from '@teal-ui';

const meta: Meta<TealUI${pascalCase}Component> = {
  title: 'Atomic/TealUI${pascalCase}',
  component: TealUI${pascalCase}Component,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    // Define component props here
  },
};

export default meta;
type Story = StoryObj<TealUI${pascalCase}Component>;

export const Default: Story = {
  args: {
    // Define default props here
  },
};
`;

// Write files
const filesToCreate = [
    { path: path.join(baseDir, `${kebabCase}.component.html`), content: htmlContent },
    { path: path.join(baseDir, `${kebabCase}.component.ts`), content: tsContent },
    { path: path.join(baseDir, `${kebabCase}.stories.ts`), content: storiesContent }
];

filesToCreate.forEach(file => {
    fs.writeFileSync(file.path, file.content);
    console.log(`Created file: ${file.path}`);
});

console.log(`\nComponent ${pascalCase} has been successfully created!`);