import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { TranslateModule } from '@ngx-translate/core';
import { ProfileInlineComponent } from './profile-inline.component';

describe('ProfileInlineComponent', () => {
  const createComponent = createComponentFactory({
    component: ProfileInlineComponent,
    imports: [
      SharedTestModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      TranslateModule.forRoot(),
    ],
  });

  let spectator: Spectator<ProfileInlineComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });
});
