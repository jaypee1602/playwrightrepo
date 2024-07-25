import { TranslateModule } from '@ngx-translate/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PaymentSchedulerFormComponent } from './payment-scheduler-form.component';

import { PaymentSchedulerFormModule } from './payment-scheduler-form.module';

describe('PaymentSchedulerFormComponent', () => {
  const createComponent = createComponentFactory({
    component: PaymentSchedulerFormComponent,
    imports: [PaymentSchedulerFormModule, TranslateModule.forRoot(), SharedTestModule.forRoot()],
    providers: [provideHttpClient(), provideHttpClientTesting()],
    declareComponent: false,
  });

  let spectator: Spectator<PaymentSchedulerFormComponent>;

  beforeEach(() => {
    spectator = createComponent({});
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
