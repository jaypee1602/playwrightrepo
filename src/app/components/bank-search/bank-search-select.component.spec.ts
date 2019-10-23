import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

import {BankSearchSelectComponent} from './bank-search-select.component';
import {GenericTypeAheadSelectModule} from '../type-ahead-select/type-ahead-select.module';

describe('BankSearchSelectComponent', () => {
  let component: BankSearchSelectComponent;
  let fixture: ComponentFixture<BankSearchSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BankSearchSelectComponent],
      imports: [
        GenericTypeAheadSelectModule,
        BrowserAnimationsModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BankSearchSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
