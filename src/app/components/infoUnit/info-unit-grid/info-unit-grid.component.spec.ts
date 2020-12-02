import { TranslateModule } from '@ngx-translate/core';
import {SharedTestModule} from '@app/shared/shared.module';
import {MatDialogModule} from '@angular/material';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {APP_BASE_HREF} from '@angular/common';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {InfoUnitGridComponent} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.component';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {StatusSelectModule} from '@app/components/status-select/status-select.module';
import {RouterModule} from '@angular/router';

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
      ButtonModule,
      MatDialogModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
    ],
    providers: [{provide: APP_BASE_HREF, useValue : '/' }]
  });

  let spectator: Spectator<InfoUnitGridComponent>;
  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
