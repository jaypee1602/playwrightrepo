import { AccountsSelectComponent } from './accounts-select.component';
import { MatProgressSpinnerModule, MatSelectModule, MatAutocompleteModule, MatInputModule } from '@angular/material';
import {ReactiveFormsModule, FormsModule, FormBuilder, Validators} from '@angular/forms';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CommonModule} from '@angular/common';
import {inject} from '@angular/core/testing';
import {By} from '@angular/platform-browser';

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

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with label', () => {
    spectator.setInput('label', 'test label');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when isLoading=true', () => {
    spectator.setInput('isLoading', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should see filtered accounts in select', async () => {
    spyOn(spectator.component.onSelect, 'emit');
    const accounts = [{
      id: 123,
      balanceSheetItem: {
        name: 'some name',
        accounts: [345, 567],
        refObjectId: 666,
      },
      created: '2019-01-01 00:00:00',
      name: 'acc name',
      refObject: 888,
    }, {
      id: 123,
      balanceSheetItem: {
        name: 'zzzz',
        accounts: [345, 567],
        refObjectId: 666,
      },
      created: '2019-01-01 00:00:00',
      name: 'xxxx',
      refObject: 888,
    }];
    spectator.setInput('formGroup', fb.group({
      fieldName: [null, Validators.max(1000)],
    }));
    spectator.setInput('accounts', accounts);
    spectator.setInput('fieldName', 'fieldName');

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
    expect(spectator.component.onSelect.emit).toHaveBeenCalledTimes(1);
  });
});
