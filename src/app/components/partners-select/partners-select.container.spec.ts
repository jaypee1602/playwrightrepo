import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {Store} from '@ngrx/store';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import {getCreditorsAll, getCreditorsIsLoading, getDebtorsAll, getDebtorsIsLoading} from '@app/core/entities';
import {PartnersSelectContainer} from './partners-select.container';
import {PartnersSelectComponent} from './partners-select.component';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import * as fromCreditors from '@app/core/entities/creditors';

describe('PartnersSelectContainer', () => {
  let fixture: ComponentFixture<PartnersSelectContainer>;
  let storeCreditors: MockStore<fromCreditors.CreditorsState>;
  let instance: PartnersSelectContainer;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        PartnersSelectContainer,
        PartnersSelectComponent
      ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatProgressSpinnerModule,
        MatSelectModule
      ],
      providers: [
        provideMockStore({
          selectors: [
            {selector: getCreditorsAll, value: []},
            {selector: getDebtorsAll, value: []},
            {selector: getCreditorsIsLoading, value: false},
            {selector: getDebtorsIsLoading, value: false},
          ],
        }),
        {provide: FormBuilder, useValue: formBuilder}
      ],
    });

    fixture = TestBed.createComponent(PartnersSelectContainer);
    instance = fixture.componentInstance;
    storeCreditors = TestBed.get(Store);

    instance.formGroup = formBuilder.group({
      partnerId: ['']
    });

    spyOn(storeCreditors, 'dispatch');
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });

  it('should dispatch creditors load on init', () => {
    const action = fromCreditors.CreditorsActions.CreditorsLoad();

    instance.creditors = [];

    fixture.detectChanges();

    expect(storeCreditors.dispatch).toHaveBeenCalledWith(action);
  });
});
