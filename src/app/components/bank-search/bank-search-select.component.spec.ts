import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { SharedTestModule } from '@app/shared/shared.module';
import { BankSearchSelectComponent } from './bank-search-select.component';

describe('BankSearchSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: BankSearchSelectComponent,
    imports: [SharedTestModule.forRoot()],
  });

  let spectator: Spectator<BankSearchSelectComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
