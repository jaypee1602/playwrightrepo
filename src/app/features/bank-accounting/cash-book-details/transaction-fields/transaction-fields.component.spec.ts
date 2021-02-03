import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionFieldsComponent} from './transaction-fields.component';
import {MatDatepickerModule} from '@angular/material';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import { SharedTestModule } from '@app/shared/shared.module';

describe('TransactionFieldsComponent', () => {
  let component: TransactionFieldsComponent;
  let fixture: ComponentFixture<TransactionFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionFieldsComponent],
      imports: [
        SharedTestModule.forRoot(),
        NumberInputModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
