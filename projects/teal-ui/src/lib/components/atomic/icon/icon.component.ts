import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { provideIcons } from '../../../common/provide-icons';

@Component({
  standalone: true,
  selector: 'tealui-icon',
  template: `<ng-icon [class]="class()" [name]="name()" />`,
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons()],
  styles: [
    `
      :host {
        svg {
          fill: unset !important;
          stroke: unset !important;
        }
      }
    `,
  ],
})
export class TealUIIconComponent {
  name = input.required<string>();
  class = input<string>();
}
