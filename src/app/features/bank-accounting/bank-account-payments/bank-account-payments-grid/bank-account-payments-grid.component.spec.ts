import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BankAccountPaymentsGridComponent} from './bank-account-payments-grid.component';
import {MatChipsModule, MatIconModule, MatTableModule} from '@angular/material';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';


describe('BookingReviewGridComponent', () => {
  let component: BankAccountPaymentsGridComponent;
  let fixture: ComponentFixture<BankAccountPaymentsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BankAccountPaymentsGridComponent],
      imports: [
        MatTableModule,
        MatIconModule,
        MatChipsModule,
        PositionsGridModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BankAccountPaymentsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
