import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TealUIComponentsModule } from './components/components.module';
import { TealUIServicesModule } from './services/services.module';

// WE SHOULD DO WITHOUT MATERIAL LATER, IT'S ONLY IN THERE BECAUSE OF LEGACY CODE.
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ButtonComponent } from './button/button.component';
import { SideSheetComponent } from './side-sheet/side-sheet.component';

const legayComponents = [ButtonComponent, SideSheetComponent];

@NgModule({
  imports: [
    CommonModule,
    MatIconModule, // LEGACY
    MatSidenavModule, // LEGACY
    TealUIComponentsModule,
    TealUIServicesModule,
  ],
  declarations: [
    legayComponents, // LEGACY
  ],
  exports: [
    TealUIComponentsModule,
    TealUIServicesModule,
    legayComponents, // LEGACY
  ],
})
export class TealUIModule {}
