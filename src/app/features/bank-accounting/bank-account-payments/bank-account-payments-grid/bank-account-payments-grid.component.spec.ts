import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BankAccountPaymentsGridComponent} from './bank-account-payments-grid.component';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {SharedTestModule} from '@app/shared/shared.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';


describe('BankAccountPaymentsGridComponent', () => {
  let component: BankAccountPaymentsGridComponent;
  let fixture: ComponentFixture<BankAccountPaymentsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BankAccountPaymentsGridComponent],
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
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
