import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';

import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { ImportDatevModule } from './import-datev.module';
import { ImportDatevComponent } from './import-datev.component';

describe('ImportDatevComponent', () => {
  const createComponent = createComponentFactory({
    component: ImportDatevComponent,
    imports: [
      ImportDatevModule,
      MatDialogModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<ImportDatevComponent>;

  beforeEach(() => {
    spectator = createComponent({
      props: {},
    });
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
