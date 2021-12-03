import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
// eslint-disable-next-line import/no-extraneous-dependencies
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';

import { ButtonComponent } from './button/button.component';
import { SideSheetComponent } from './side-sheet/side-sheet.component';

@NgModule({
  imports: [CommonModule, MatIconModule, MatSidenavModule],
  declarations: [ButtonComponent, SideSheetComponent],
  exports: [ButtonComponent, SideSheetComponent],
})
export class TealUIModule {}
