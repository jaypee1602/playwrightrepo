import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionFieldsComponent} from './transaction-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatDatepickerModule, MatInputModule, MatSelectModule} from '@angular/material';
import {NumberInputModule} from '@app/components/number-input/number-input.module';

describe('TransactionFieldsComponent', () => {
  let component: TransactionFieldsComponent;
  let fixture: ComponentFixture<TransactionFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionFieldsComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        NumberInputModule,
        MatDatepickerModule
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
