import { NgModule } from '@angular/core';
import { FileUploadModule } from '@app/components/file-upload/file-upload.module';
import { TenantSelectModule } from '@app/components/tenant-select/tenant-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { NavigationComponent } from './navigation.component';
import { ProfileComponent } from './profile/profile.component';
import { TasksNotificationsComponent } from './tasks-notifications/tasks-notifications.component';

@NgModule({
  declarations: [NavigationComponent, ProfileComponent, TasksNotificationsComponent],
  exports: [NavigationComponent],
  imports: [SharedModule, FileUploadModule, TenantSelectModule],
})
export class NavigationModule {}
