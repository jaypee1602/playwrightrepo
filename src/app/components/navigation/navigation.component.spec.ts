import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { LayoutModule } from '@angular/cdk/layout';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { FileUploadModule } from '@app/components/file-upload/file-upload.module';
import { RouterTestingModule } from '@angular/router/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { HttpClientModule } from '@angular/common/http';
import { TenantSelectModule } from '@app/components/tenant-select/tenant-select.module';
import { TasksNotificationsModule } from '@app/components/tasks-notifications/tasks-notifications.module';
import { NavigationComponent } from './navigation.component';
import { ProfileComponent } from './profile/profile.component';

describe('NavigationComponent', () => {
  const createComponent = createComponentFactory({
    component: NavigationComponent,
    declarations: [ProfileComponent],
    imports: [
      NoopAnimationsModule,
      SharedTestModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      RouterTestingModule,
      LayoutModule,
      TranslateModule.forRoot(),
      FileUploadModule,
      HttpClientModule,
      TenantSelectModule,
      TasksNotificationsModule,
    ],
  });

  let spectator: Spectator<NavigationComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
