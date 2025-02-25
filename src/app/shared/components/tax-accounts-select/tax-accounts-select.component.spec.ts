import { TestBed, waitForAsync } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { TaxAccountsSelectComponent } from './tax-accounts-select.component';
import { BankAccountsApiService } from '@app/shared/services/api';

class MockBankAccountsApiService {
}

describe('TaxAccountsSelectComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [TaxAccountsSelectComponent],
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
      providers: [
        { provide: BankAccountsApiService, useClass: MockBankAccountsApiService },
      ],
    }).compileComponents();
  }));

  const createComponent = createComponentFactory({
    component: TaxAccountsSelectComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
  });

  let spectator: Spectator<TaxAccountsSelectComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });
});
