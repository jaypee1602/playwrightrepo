import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CreateCashBookDialogComponent} from './create-cash-book-dialog.component';
import {CashBookFieldsComponent} from '@app/features/bank-accounting/cash-books/cash-book-fields/cash-book-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatDialogModule, MatInputModule, MatSelectModule} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('CreateCashBookDialogComponent', () => {
  let component: CreateCashBookDialogComponent;
  let fixture: ComponentFixture<CreateCashBookDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        CreateCashBookDialogComponent,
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
    fixture = TestBed.createComponent(CreateCashBookDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
