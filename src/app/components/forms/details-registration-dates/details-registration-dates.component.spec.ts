import { StoreModule } from '@ngrx/store';
import { FormService } from '@app/core/services';
import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import * as fromStore from '@app/core/store';

import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { DetailsRegistrationDatesModule } from './details-registration-dates.module';
import { DetailsRegistrationDatesComponent } from './details-registration-dates.component';

registerLocaleData(localeDe);

describe('DetailsRegistrationDatesComponent', () => {
  const createComponent = createComponentFactory({
    component: DetailsRegistrationDatesComponent,
    providers: [FormService],
    imports: [
      DetailsRegistrationDatesModule,
      SharedTestModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      TranslateModule.forRoot(),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<DetailsRegistrationDatesComponent>;

  beforeEach(() => {
    spectator = createComponent({
      props: {},
    });
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
