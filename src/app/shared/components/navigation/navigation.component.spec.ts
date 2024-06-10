import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { LayoutModule } from '@angular/cdk/layout';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { RouterTestingModule } from '@angular/router/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { HttpClientModule } from '@angular/common/http';
import { TenantSelectModule } from '@app/shared/components/tenant-select/tenant-select.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { NavigationComponent } from './navigation.component';
import { ProfileComponent } from './profile/profile.component';
import { TasksNotificationsComponent } from './tasks-notifications/tasks-notifications.component';

describe('NavigationComponent', () => {
  const createComponent = createComponentFactory({
    component: NavigationComponent,
    declarations: [ProfileComponent, TasksNotificationsComponent],
    imports: [
      BrowserAnimationsModule,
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
      ApolloTestingModule,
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
