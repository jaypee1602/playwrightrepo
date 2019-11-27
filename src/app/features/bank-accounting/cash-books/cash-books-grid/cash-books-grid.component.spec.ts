import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CashBooksGridComponent} from './cash-books-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';

describe('CashBooksGridComponent', () => {
  let component: CashBooksGridComponent;
  let fixture: ComponentFixture<CashBooksGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CashBooksGridComponent],
      imports: [
        RouterModule.forRoot([]),
        MatTableModule,
        MatIconModule
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CashBooksGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
