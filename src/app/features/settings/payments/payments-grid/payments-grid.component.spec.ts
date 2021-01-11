import {PaymentsGridComponent} from './payments-grid.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {SharedTestModule} from '@app/shared/shared.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import { TranslateModule } from '@ngx-translate/core';

describe('PaymentGridComponent', () => {

  const createComponent = createComponentFactory({
    component: PaymentsGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      RefObjectSelectModule,
      TranslateModule.forRoot()
    ]
  });

  let spectator: Spectator<PaymentsGridComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });
});
