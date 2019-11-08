import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CashbookTransactionsGridComponent} from './cashbook-transactions-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';

describe('TransactionsGridComponent', () => {
  let component: CashbookTransactionsGridComponent;
  let fixture: ComponentFixture<CashbookTransactionsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CashbookTransactionsGridComponent],
      imports: [
        MatTableModule,
        MatIconModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CashbookTransactionsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
