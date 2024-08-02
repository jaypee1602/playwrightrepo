import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { APP_BASE_HREF } from '@angular/common';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { InfoUnitGridComponent } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.component';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { StatusSelectModule } from '@app/shared/components/status-select/status-select.module';
import { RouterModule } from '@angular/router';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('InfoUnitGridComponent', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitGridComponent,
    imports: [
      RouterModule.forRoot([]),
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      CategoriesSelectModule,
      RefObjectSelectModule,
      PartnersSelectModule,
      UsersSelectModule,
      StatusSelectModule,
      MatDialogModule,
      ApolloTestingModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
    providers: [{ provide: APP_BASE_HREF, useValue: '/' }, provideHttpClient(), provideHttpClientTesting()],
  });

  let spectator: Spectator<InfoUnitGridComponent>;
  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
