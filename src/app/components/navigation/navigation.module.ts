import {NgModule} from '@angular/core';
import {MatSidenavModule} from '@angular/material';
import {NavigationComponent} from './navigation.component';
import {ButtonModule} from '@app/components/button/button.module';
import {FileUploadModule} from '@app/components/file-upload/file-upload.module';
import {TenantSelectModule} from '@app/components/tenant-select/tenant-select.module';
import {SharedModule} from '@app/shared/shared.module';

@NgModule({
  declarations: [
    NavigationComponent
  ],
  exports: [
    NavigationComponent
  ],
  imports: [
    SharedModule,
    MatSidenavModule,
    ButtonModule,
    FileUploadModule,
    TenantSelectModule
  ]
})
export class NavigationModule {
}
