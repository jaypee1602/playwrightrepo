import { NgModule } from '@angular/core';
import { FileUploadModule } from '@app/components/file-upload/file-upload.module';
import { TenantSelectModule } from '@app/components/tenant-select/tenant-select.module';
import { TasksNotificationsModule } from '@app/components/tasks-notifications/tasks-notifications.module';
import { SharedModule } from '@app/shared/shared.module';
import { NavigationComponent } from './navigation.component';
import { ProfileComponent } from './profile/profile.component';

@NgModule({
  declarations: [NavigationComponent, ProfileComponent],
  exports: [NavigationComponent],
  imports: [SharedModule, FileUploadModule, TenantSelectModule, TasksNotificationsModule],
})
export class NavigationModule {}
