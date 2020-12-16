import { TranslateModule } from '@ngx-translate/core';
import {LayoutModule} from '@angular/cdk/layout';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {
  MatButtonModule,
  MatIconModule,
  MatListModule,
  MatMenuModule,
  MatSidenavModule,
  MatToolbarModule,
} from '@angular/material';

import {NavigationComponent} from './navigation.component';
import {FileUploadModule} from '@app/components/file-upload/file-upload.module';
import {ButtonModule} from '@app/components/button/button.module';
import {RouterTestingModule} from '@angular/router/testing';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {HttpClientModule} from '@angular/common/http';
import {TenantSelectModule} from '@app/components/tenant-select/tenant-select.module';

describe('NavigationComponent', () => {
  const createComponent = createComponentFactory({
    component: NavigationComponent,
    imports: [
      NoopAnimationsModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      RouterTestingModule,
      LayoutModule,
      TranslateModule.forRoot(),
      MatButtonModule,
      MatIconModule,
      MatListModule,
      MatSidenavModule,
      MatToolbarModule,
      MatMenuModule,
      FileUploadModule,
      ButtonModule,
      HttpClientModule,
      TenantSelectModule
    ],
  });

  let spectator: Spectator<NavigationComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
