# TealUI

TealUI is a comprehensive UI component library designed for Angular applications. It provides a wide range of reusable, customizable, and accessible components that help developers build modern and consistent user interfaces efficiently. With TealUI, you can leverage pre-built components, integrate icons seamlessly, and utilize Storybook for interactive component development and testing.

## Table of Contents

- [Table of Contents](#table-of-contents)
- [Using a Component](#using-a-component)
- [Storybook](#storybook)
  - [Start Storybook](#start-storybook)
  - [Team Access / Docker](#team-access--docker)
- [Icons](#icons)
  - [Use Icons](#use-icons)
  - [Integrate Icons in Your Component](#integrate-icons-in-your-component)
- [Component Types](#component-types)
  - [Atomic Components](#atomic-components)
  - [Composite Components](#composite-components)
  - [Legacy Components](#legacy-components)
- [Testing](#testing)
- [Adding a New Component](#adding-a-new-component)

## Using a Component

To use a TealUI component in your application, follow these steps:

1. **Import the Component**: Import the component into your Angular module. For example, if you want to use the `TealUIButton` component, add the following import statement:
    ```typescript
    import { TealUIButton } from '@teal-ui';
    ```

2. **Add to Declarations**: Add the component to the imports array of your module:
    ```typescript
    @NgModule({
      imports: [
        TealUIButton,
      ],
    })
    export class YourModule { }
    ```

3. **Use in Template**: Use the component in your HTML template. For example, to use the `TealUIButton` component, add the following tag:
    ```html
    <tealui-button></tealui-button>
    ```

4. **Pass Inputs and Outputs**: If the component has input properties or output events, bind them in your template. For example:
    ```html
    <tealui-button (click)="handleClick()">Click Me!</tealui-button>
    ```

## Storybook

TealUI includes Storybook for previewing the components. Storybook provides an interactive environment where you can view and test the components in isolation. 

### Start Storybook

To start Storybook, use the following command:

> **Note:** Ensure that you run this command from the root directory of the project.

```
npm run storybook
```

### Team Access / Docker

In the future, a Docker container will be provided to make Storybook accessible to the entire team. This will allow for a consistent development environment and easier sharing of the Storybook instance. Stay tuned for updates on how to use the Docker container.

## Icons

TealUI uses `ng-icon` for incorporating icons into your components. `ng-icon` is already installed. 

### Use Icons ###
Visit the [ng-icons icon library](https://ng-icons.github.io/ng-icons/#/browse-icons) to browse and select the icons you want to use. <b>Please only use Material Baseline or Outline Icons.</b>

Add the name of the icon `matAddAPhoto` as paramter when using a component.

### Integrate Icons in Your Component

To integrate icons into your component, follow these steps:

1. **Import NgIcon and Icons**: Import `NgIcon` and the specific icons you want to use in your component. 
    ```typescript
    import { NgIcon, provideIcons } from '@ng-icons/core';
    import * as baselineIcons from '@ng-icons/material-icons/baseline';
    import * as outlineIcons from '@ng-icons/material-icons/outline';
    ```

2. **Add NgIcon to your Component**: Add `NgIcon` to the imports array of your component and add the viewProvider:
    ```typescript
    @NgModule({
      imports: [
        NgIcon,
      ],
      viewProviders: [provideIcons({ ...baselineIcons, ...outlineIcons })],
    })
    export class YourComponent { }
    ```

3. **Use Icon in Template**: Use the icon in your HTML template. For example, to use the `matAddAPhoto` icon, add the following tag:
    ```html
    <ng-icon icon="matAddAPhoto"></ng-icon>
    <ng-icon [icon]="icon"></ng-icon>
    ```

## Component Types

### Atomic Components
Atomic components are the basic building blocks of the UI. They are simple, reusable components. You can find them in the following path:
```
/src/lib/components/atomic
```

### Composite Components
Composite components are made up of multiple atomic components or have a specific purpose. Examples of composite components include `limit-select` and `cursor-paginator`. They can be found in the following path:
```
/src/lib/components/composite
```

### Legacy Components
Legacy components are the older components of the library. They can be found in the following path:
```
/src/lib
```

## Testing

TealUI uses Storybook for automated unit tests and snapshot tests. These tests ensure that the components work as expected and help maintain the quality of the library. Snapshot tests capture the rendered output of components and compare them to previous snapshots to detect any changes. Both types of tests run simultaneously. To run the tests, use the following command:
```
npm run test
```

## Adding a New Component

To add a new component to TealUI, follow these steps:

1. **Create a New Folder**: Create a new folder for your component under the appropriate category (atomic or composite). The folder name should be descriptive of the component's purpose.

2. **Component Naming**: The component class name should always start with `TealUI`. For example, if you are creating a button component, the class name should be `TealUIButton`.

3. **Required Files**: Each component needs the following files:
    - `demo.component.html`: The HTML template for the component.
    - `demo.component.ts`: The TypeScript file for the component logic.
    - `demo.component.scss`: The SCSS file for the component styles.
    - `demo.component.stories.ts`: The Storybook file for the component stories.

4. **Standalone Components**: Ensure that each component is standalone.

5. **Add to Module**: Add the new component to its parent module. This involves importing the component and declaring it in the module's declarations and exports array.

6. **Export via public-api.ts**: Make the component available through the `public-api.ts` file. This allows the component to be imported and used in the application.

7. **Write Play Tests**: In the Storybook file (`demo.component.stories.ts`), write play tests to ensure the component behaves as expected. Play tests simulate user interactions and verify the component's functionality. This helps catch issues early and improves the reliability of the component.

8. **Run Local Tests to Create a Snapshot**: Before committing your new component, run local tests to create a snapshot and ensure everything is working correctly.