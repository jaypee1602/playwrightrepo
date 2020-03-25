import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RefObjectPaymentMethodSelectComponent } from './ref-object-payment-method-select.component';

describe('RefObjectPaymentMethodSelectComponent', () => {
  let component: RefObjectPaymentMethodSelectComponent;
  let fixture: ComponentFixture<RefObjectPaymentMethodSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RefObjectPaymentMethodSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RefObjectPaymentMethodSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
