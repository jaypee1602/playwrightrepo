import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CashBooksComponent} from './cash-books.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule, MatIconModule, MatInputModule, MatProgressSpinnerModule, MatSelectModule, MatTableModule} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {CashBookFieldsComponent} from './cash-book-fields/cash-book-fields.component';
import {CashBooksGridComponent} from './cash-books-grid/cash-books-grid.component';
import {UpsertCashBookComponent} from './upsert-cash-book/upsert-cash-book.component';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';

describe('CashBooksComponent', () => {
  let component: CashBooksComponent;
  let fixture: ComponentFixture<CashBooksComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        CashBooksComponent,
        CashBookFieldsComponent,
        CashBooksGridComponent,
        UpsertCashBookComponent
      ],
      imports: [
        ReactiveFormsModule,
        RouterModule.forRoot([]),
        BrowserAnimationsModule,
        MatInputModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatTableModule,
        MatIconModule,
        RefObjectSelectModule,
        CardViewModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CashBooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
