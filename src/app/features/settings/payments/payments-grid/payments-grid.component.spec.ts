import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { TranslateModule } from '@ngx-translate/core';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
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
