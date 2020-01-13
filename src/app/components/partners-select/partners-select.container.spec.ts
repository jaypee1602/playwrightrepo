import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {Store} from '@ngrx/store';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import * as fromPartners from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {PartnersSelectContainer} from './partners-select.container';
import {PartnersSelectComponent} from './partners-select.component';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';

describe('PartnersSelectContainer', () => {
  let fixture: ComponentFixture<PartnersSelectContainer>;
  let store: MockStore<fromPartners.PartnersState>;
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
            {selector: getPartnersAll, value: []},
            {selector: getPartnersIsLoading, value: false},
          ],
        }),
        {provide: FormBuilder, useValue: formBuilder}
      ],
    });

    fixture = TestBed.createComponent(PartnersSelectContainer);
    instance = fixture.componentInstance;
    store = TestBed.get(Store);

    instance.formGroup = formBuilder.group({
      partnerId: ['']
    });

    spyOn(store, 'dispatch');
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });

  it('should dispatch a partners load on init', () => {
    const action = fromPartners.PartnersActions.PartnersLoad();

    fixture.detectChanges();

    expect(store.dispatch).toHaveBeenCalledWith(action);
  });
});
