import { TranslateModule } from '@ngx-translate/core';
import { PaymentSchedulerFormComponent } from './payment-scheduler-form.component';

import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

import {PaymentSchedulerFormModule} from './payment-scheduler-form.module';

describe('PaymentSchedulerFormComponent', () => {
  const createComponent = createComponentFactory({
    component: PaymentSchedulerFormComponent,
    imports: [
      PaymentSchedulerFormModule,
      TranslateModule.forRoot()
    ],
    declareComponent: false,
  });

  let spectator: Spectator<PaymentSchedulerFormComponent>;

  beforeEach(() => spectator = createComponent({
    props: {
      isTesting: true
    }
  }));

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  // it('should match snapshot when tytle is set', () => {
  //   let output;
  //   spectator.output('commentSubmit').subscribe(result => output = result);
  //   spectator.detectChanges();

  //   expect(output).toMatchSnapshot();
  // });
});
