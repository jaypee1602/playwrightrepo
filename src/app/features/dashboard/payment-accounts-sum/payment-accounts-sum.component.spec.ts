import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentAccountsSumComponent } from './payment-accounts-sum.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('PaymentAccountsSumComponent', () => {
  let component: PaymentAccountsSumComponent;
  let fixture: ComponentFixture<PaymentAccountsSumComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentAccountsSumComponent ],
      imports: [
        CardViewModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentAccountsSumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
