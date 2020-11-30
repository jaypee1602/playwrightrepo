import {PaymentsGridComponent} from './payments-grid.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {SharedTestModule} from '@app/shared/shared.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {ButtonModule} from '@app/components/button/button.module';

describe('PaymentGridComponent', () => {

  const createComponent = createComponentFactory({
    component: PaymentsGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      RefObjectSelectModule,
      ButtonModule
    ]
  });

  let spectator: Spectator<PaymentsGridComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });
});
