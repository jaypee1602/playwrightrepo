import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PaymentMethodSelectComponent} from './payment-method-select.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material';

describe('PaymentMethodSelectComponent', () => {
  let component: PaymentMethodSelectComponent;
  let fixture: ComponentFixture<PaymentMethodSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentMethodSelectComponent],
      imports: [
        ReactiveFormsModule,
        MatSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentMethodSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
