import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UpsertCashBookComponent} from './upsert-cash-book.component';
import {CashBookFieldsComponent} from '../cash-book-fields/cash-book-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatInputModule, MatSelectModule} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('UpsertCashBookComponent', () => {
  let component: UpsertCashBookComponent;
  let fixture: ComponentFixture<UpsertCashBookComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        UpsertCashBookComponent,
        CashBookFieldsComponent,
      ],
      imports: [
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatInputModule,
        MatSelectModule,
        RefObjectSelectModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertCashBookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
