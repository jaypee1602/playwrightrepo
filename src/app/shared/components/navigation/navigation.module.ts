import { NgModule } from '@angular/core';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { TenantSelectModule } from '@app/shared/components/tenant-select/tenant-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavigationComponent } from './navigation.component';
import { ProfileComponent } from './profile/profile.component';
import { ProfileInlineComponent } from './profile-inline/profile-inline.component';
import { TasksNotificationsComponent } from './tasks-notifications/tasks-notifications.component';
import { SidenavMenuComponent } from './sidenav-menu/sidenav-menu.component';

@NgModule({
  declarations: [
    NavigationComponent,
    ProfileComponent,
    ProfileInlineComponent,
    SidenavMenuComponent,
    TasksNotificationsComponent,
  ],
  exports: [NavigationComponent],
  imports: [SharedModule, FileUploadModule, TenantSelectModule, MatSidenavModule],
})
export class NavigationModule {}
