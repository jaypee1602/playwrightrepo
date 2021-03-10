import {NgModule} from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import {NavigationComponent} from './navigation.component';
import {FileUploadModule} from '@app/components/file-upload/file-upload.module';
import {TenantSelectModule} from '@app/components/tenant-select/tenant-select.module';
import {TasksNotificationsModule} from '@app/components/tasks-notifications/tasks-notifications.module';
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
    FileUploadModule,
    TenantSelectModule,
    TasksNotificationsModule
  ]
})
export class NavigationModule {
}
