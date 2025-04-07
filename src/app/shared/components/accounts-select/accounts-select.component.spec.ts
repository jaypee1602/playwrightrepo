import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatInputModule } from '@angular/material/input';
import { provideMockStore } from '@ngrx/store/testing';
import { TranslateModule } from '@ngx-translate/core';
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { inject } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Account } from '@app/shared/models';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { AccountsSelectComponent } from './accounts-select.component';
import { BankAccountsApiService } from '@app/shared/services/api';

class MockBankAccountsApiService {}

describe('AccountsSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: AccountsSelectComponent,
    imports: [
      MatAutocompleteModule,
      FormsModule,
      ReactiveFormsModule,
      MatInputModule,
      MatProgressSpinnerModule,
      TranslateModule.forRoot(),
      ScrollingModule,
    ],
    providers: [
      FormBuilder,
      { provide: BankAccountsApiService, useClass: MockBankAccountsApiService },
      provideMockStore(),
    ],
  });

  let spectator: Spectator<AccountsSelectComponent>;
  let fb: FormBuilder;
  beforeEach(inject([FormBuilder], (service) => {
    fb = service;
    spectator = createComponent();
  }));

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should see filtered accounts in select', async () => {
    spectator.setInput('formControlName', 'accountNumber');
    jest.spyOn(spectator.component.selectAccount, 'emit');
    const accounts: Partial<Account[]> = [
      {
        id: '123',
        name: 'acc name',
        accountNumber: 123,
      },
      {
        id: '123',
        name: 'xxxx',
        accountNumber: 124,
      },
    ];
    spectator.setInput(
      'formGroup',
      fb.group({
        accountNumber: [null, Validators.max(1000)],
      }),
    );
    spectator.setInput('accounts', accounts);
    spectator.setInput('value', 123);

    const { fixture } = spectator;
    const inputElement = fixture.debugElement.query(By.css('input'));
    inputElement.nativeElement.dispatchEvent(new Event('focusin'));
    inputElement.nativeElement.value = 'acc';
    inputElement.nativeElement.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();

    const matOptions = spectator.fixture.debugElement.queryAll(By.css('.mdc-list-item__primary-text'));
    expect(matOptions.length).toEqual(1);

    const optionToClick = matOptions[0].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();
    expect(spectator.component.selectAccount.emit).toHaveBeenCalled();
  });
});
