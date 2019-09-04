import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsGridComponent} from './transactions-grid.component';
import {MatCheckboxModule, MatSelectModule, MatTableModule} from '@angular/material';

describe('TransactionsGridComponent', () => {
  let component: TransactionsGridComponent;
  let fixture: ComponentFixture<TransactionsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionsGridComponent],
      imports: [
        MatTableModule,
        MatCheckboxModule,
        MatSelectModule,
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
