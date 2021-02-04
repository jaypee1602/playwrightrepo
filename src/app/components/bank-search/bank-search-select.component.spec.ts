import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import {BankSearchSelectComponent} from './bank-search-select.component';
import { SharedTestModule } from '@app/shared/shared.module';

describe('BankSearchSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: BankSearchSelectComponent,
    imports: [SharedTestModule.forRoot()],
  });

  let spectator: Spectator<BankSearchSelectComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });
});
