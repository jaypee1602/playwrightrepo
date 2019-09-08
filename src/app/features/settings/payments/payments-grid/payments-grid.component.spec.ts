import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PaymentsGridComponent} from './payments-grid.component';
import {MatIconModule, MatInputModule, MatTableModule} from '@angular/material';

describe('PaymentGridComponent', () => {
  let component: PaymentsGridComponent;
  let fixture: ComponentFixture<PaymentsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentsGridComponent],
      imports: [
        MatTableModule,
        MatInputModule,
        MatIconModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
