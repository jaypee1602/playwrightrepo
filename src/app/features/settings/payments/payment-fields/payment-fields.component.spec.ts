import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PaymentFieldsComponent} from './payment-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatCheckboxModule, MatInputModule} from '@angular/material';

describe('PaymentFieldsComponent', () => {
  let component: PaymentFieldsComponent;
  let fixture: ComponentFixture<PaymentFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentFieldsComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatCheckboxModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
