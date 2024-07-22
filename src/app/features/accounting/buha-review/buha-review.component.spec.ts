import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';

import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { BuhaReviewModule } from './buha-review.module';
import { BuhaReviewComponent } from './buha-review.component';

describe('BuhaReviewComponent', () => {
  const createComponent = createComponentFactory({
    component: BuhaReviewComponent,
    imports: [
      BuhaReviewModule,
      MatDialogModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
    providers: [provideHttpClient(), provideHttpClientTesting()],
    declareComponent: false,
  });

  let spectator: Spectator<BuhaReviewComponent>;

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
