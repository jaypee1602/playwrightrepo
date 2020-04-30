import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UpsertCashBookDialogComponent} from './upsert-cash-book-dialog.component';
import {CashBookFieldsComponent} from '@app/features/bank-accounting/cash-books/cash-book-fields/cash-book-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatDialogModule, MatInputModule, MatSelectModule} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('CreateCashBookDialogComponent', () => {
  let component: UpsertCashBookDialogComponent;
  let fixture: ComponentFixture<UpsertCashBookDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        UpsertCashBookDialogComponent,
        CashBookFieldsComponent
      ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        RefObjectSelectModule,
        MatDialogModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertCashBookDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
