import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsListComponent} from './transactions-list.component';
import {
  MatCardModule,
  MatPaginatorModule,
  MatTableModule
} from '@angular/material';
import {CommonModule} from '@angular/common';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('TransactionsListComponent', () => {
  let component: TransactionsListComponent;
  let fixture: ComponentFixture<TransactionsListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionsListComponent],
      imports: [
        BrowserAnimationsModule,
        CommonModule,
        MatCardModule,
        MatTableModule,
        MatPaginatorModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
