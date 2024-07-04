import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { Apollo } from 'apollo-angular';
import { ManualBookingFormModule } from './manual-booking-form.module';
import { ManualBookingFormComponent } from './manual-booking-form.component';

describe('ManualBookingFormComponent', () => {
  const createComponent = createComponentFactory({
    component: ManualBookingFormComponent,
    imports: [ManualBookingFormModule, SharedTestModule.forRoot(), TranslateModule.forRoot()],
    declareComponent: false,
    providers: [{ provide: Apollo, useValue: {} }],
  });

  let spectator: Spectator<ManualBookingFormComponent>;

  beforeEach(() => {
    spectator = createComponent({});
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
