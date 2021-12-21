import { MatSidenavModule } from '@angular/material/sidenav';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { boolean, number } from '@storybook/addon-knobs';
import { moduleMetadata } from '@storybook/angular';
import { SideSheetComponent } from './side-sheet.component';

export default {
  title: 'Side Sheet',
  component: SideSheetComponent,
  decorators: [
    moduleMetadata({
      imports: [BrowserAnimationsModule, MatSidenavModule],
    }),
  ],
};

export const Default = () => ({
  component: SideSheetComponent,
  template: `<teal-side-sheet [isOpen]="true" [sideSheetWidth]="50" sideMode="over">
              <div class="teal-content">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                      quis nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in reprehenderit in
                        voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
              </div>
            <h2 class="teal-side-content">Side Content</h2>
           </teal-side-sheet>`,
  props: {
    sideSheetWidth: number('width', 50),
    isOpen: boolean('open', true),
  },
});
