import {inject} from '@angular/core/testing';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatInputModule, MatSelectModule} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {UpsertCashBookComponent} from './upsert-cash-book.component';
import {CashBookFieldsComponent} from '../cash-book-fields/cash-book-fields.component';
import {CashBook, generateMockCashBook} from '@app/core/models';

describe('UpsertCashBookComponent', () => {

  const createComponent = createComponentFactory({
    component: UpsertCashBookComponent,
    imports: [
      ReactiveFormsModule,
      BrowserAnimationsModule,
      MatInputModule,
      MatSelectModule,
      RefObjectSelectModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
    ],
    providers: [
      FormBuilder
    ],
    declarations: [
      CashBookFieldsComponent,
    ],
  });

  let spectator: Spectator<UpsertCashBookComponent>;
  let fb: FormBuilder;
  beforeEach(inject([FormBuilder], service => {
    fb = service;
    spectator = createComponent();
  }));

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should reset and patch cashbook value, when "cashBook" input is set', () => {
    const component = spectator.component;
    const cashBook: CashBook = generateMockCashBook();

    spectator.setInput('formGroup', fb.group({
      id: [null],
      name: [null, Validators.required],
      currency: [null, Validators.required],
      refObjectId: [null, Validators.required]
    }));

    expect(component.formGroup.get('id').value).toBeNull();

    spectator.setInput('cashBook', cashBook);

    expect(component.formGroup.get('id').value).toBe(cashBook.id);
  });

  it('should not patch cashbook, when cashBook=null', () => {
    const component = spectator.component;
    const cashBook = null;

    spectator.setInput('cashBook', cashBook);

    expect(component.formGroup.get('id').value).toBeNull();
  });

  it('should emit onUpsertCashBook event on click button', () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

    spyOn(component.onUpsertCashBook, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.update-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.onUpsertCashBook.emit).toHaveBeenCalledTimes(1);
  });
});
