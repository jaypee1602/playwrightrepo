import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import {BankSearchSelectComponent} from './bank-search-select.component';
import {GenericTypeAheadSelectModule} from '../type-ahead-select/type-ahead-select.module';

describe('BankSearchSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: BankSearchSelectComponent,
    imports: [GenericTypeAheadSelectModule],
  });

  let spectator: Spectator<BankSearchSelectComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });
});
