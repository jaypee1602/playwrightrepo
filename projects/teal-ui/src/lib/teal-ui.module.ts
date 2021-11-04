import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
// eslint-disable-next-line import/no-extraneous-dependencies
import { MatIconModule } from '@angular/material/icon';

import { ButtonComponent } from './button/button.component';

@NgModule({
  imports: [CommonModule, MatIconModule],
  declarations: [ButtonComponent],
  exports: [ButtonComponent],
})
export class TealUIModule {}
