import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PaymentsGridComponent } from './payments-grid.component';

describe('PaymentGridComponent', () => {
  const createComponent = createComponentFactory({
    component: PaymentsGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      RefObjectSelectModule,
      TranslateModule.forRoot(),
      NumberInputModule,
    ],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });

  let spectator: Spectator<PaymentsGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
