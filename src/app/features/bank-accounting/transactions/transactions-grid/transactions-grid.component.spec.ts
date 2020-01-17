import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsGridComponent} from './transactions-grid.component';
import {MatCheckboxModule, MatIconModule, MatPaginatorModule, MatSelectModule, MatTableModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('TransactionsGridComponent', () => {
  let component: TransactionsGridComponent;
  let fixture: ComponentFixture<TransactionsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionsGridComponent],
      imports: [
        BrowserAnimationsModule,
        MatTableModule,
        MatIconModule,
        MatCheckboxModule,
        MatSelectModule,
        MatPaginatorModule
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
