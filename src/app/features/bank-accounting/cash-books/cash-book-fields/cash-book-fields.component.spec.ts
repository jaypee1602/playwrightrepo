import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CashBookFieldsComponent} from './cash-book-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatInputModule, MatSelectModule} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';

describe('CashBookFieldsComponent', () => {
  let component: CashBookFieldsComponent;
  let fixture: ComponentFixture<CashBookFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CashBookFieldsComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        RefObjectSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CashBookFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
