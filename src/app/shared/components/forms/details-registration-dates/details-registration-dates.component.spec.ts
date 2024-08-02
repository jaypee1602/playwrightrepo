import { StoreModule } from '@ngrx/store';
import { FormService } from '@app/shared/services/local';
import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import * as fromStore from '@app/store';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DetailsRegistrationDatesModule } from './details-registration-dates.module';
import { DetailsRegistrationDatesComponent } from './details-registration-dates.component';

describe('DetailsRegistrationDatesComponent', () => {
  const createComponent = createComponentFactory({
    component: DetailsRegistrationDatesComponent,
    providers: [FormService, provideHttpClient(), provideHttpClientTesting()],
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
});
