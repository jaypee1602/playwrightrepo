import { AccountsSelectComponent } from './accounts-select.component';
import { MatProgressSpinnerModule, MatSelectModule, MatAutocompleteModule, MatInputModule } from '@angular/material';
import {ReactiveFormsModule, FormsModule, FormBuilder, Validators} from '@angular/forms';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CommonModule} from '@angular/common';
import {inject} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {Account} from '@app/core/models';

describe('AccountsSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: AccountsSelectComponent,
    imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      MatSelectModule,
      MatInputModule,
      MatAutocompleteModule,
      MatProgressSpinnerModule
    ],
    providers: [
      FormBuilder
    ]
  });

  let spectator: Spectator<AccountsSelectComponent>;
  let fb: FormBuilder;
  beforeEach(inject([FormBuilder], (service) => {
    fb = service;
    spectator = createComponent();
  }));

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should see filtered accounts in select', async () => {
    spectator.setInput('fieldName', 'accountNumber');
    spyOn(spectator.component.onSelect, 'emit');
    const accounts: Partial<Account[]> = [{
      id: 123,
      balanceSheetItem: {
        name: 'some name',
        accounts: [345, 567],
        refObjectId: 666,
        id: 1
      },
      created: '2019-01-01 00:00:00',
      name: 'acc name',
      accountNumber: 123
    }, {
      id: 123,
      balanceSheetItem: {
        name: 'zzzz',
        accounts: [345, 567],
        refObjectId: 666,
        id: 2
      },
      created: '2019-01-01 00:00:00',
      name: 'xxxx'
    }];
    spectator.setInput('formGroup', fb.group({
      accountNumber: [null, Validators.max(1000)],
    }));
    spectator.setInput('accounts', accounts);
    spectator.setInput('selectedAccountNumber', 123);

    const fixture = spectator.fixture;
    const inputElement = fixture.debugElement.query(By.css('input'));
    inputElement.nativeElement.dispatchEvent(new Event('focusin'));
    inputElement.nativeElement.value = 'acc';
    inputElement.nativeElement.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();

    const matOptions = spectator.fixture.debugElement.queryAll(By.css('.mat-option-text'));
    expect(matOptions.length).toEqual(1);

    const optionToClick = matOptions[0].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();
    expect(spectator.component.onSelect.emit).toHaveBeenCalledTimes(2);
  });
});
