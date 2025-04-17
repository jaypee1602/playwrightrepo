import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { TealUIButtonComponent } from './button/button.component';
import { TealUIErrorComponent } from './error/error.component';
import { TealUIButtonGroupComponent } from './button-group/button-group.component';
import { TealUIInfoCardComponent } from './info-card/info-card.component';
import { TealUISkeletonComponent } from './skeleton/skeleton.component';
import { TealUIEmptyComponent } from './empty/empty.component';
import { TealUISelectComponent } from './select/select.component';
import { TealUIHorizontalSelectBarComponent } from './select-horizontal/horizontal-select-bar.component';
import { TealUISpinnerComponent } from './spinner/spinner.component';
import { TealUISortComponent } from './sort/sort.component';
import { TealUIPopoverComponent } from './popover/popover.component';
import { TealUITooltipComponent } from './tooltip/tooltip.component';

const components = [
  TealUIButtonComponent,
  TealUIButtonGroupComponent,
  TealUIErrorComponent,
  TealUIInfoCardComponent,
  TealUISkeletonComponent,
  TealUISpinnerComponent,
  TealUIEmptyComponent,
  TealUISelectComponent,
  TealUIHorizontalSelectBarComponent,
  TealUISortComponent,
  TealUIPopoverComponent,
  TealUITooltipComponent,
];

@NgModule({
  imports: [CommonModule, ...components],
  exports: [...components],
})
export class TealUIAtomicComponentsModule { }
