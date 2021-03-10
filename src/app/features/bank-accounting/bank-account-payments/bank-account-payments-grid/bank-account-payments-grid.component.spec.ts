import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {BankAccountPaymentsGridComponent} from './bank-account-payments-grid.component';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {SharedTestModule} from '@app/shared/shared.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core';


describe('BankAccountPaymentsGridComponent', () => {
  let component: BankAccountPaymentsGridComponent;
  let fixture: ComponentFixture<BankAccountPaymentsGridComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [BankAccountPaymentsGridComponent],
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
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
