import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountsSelectComponent } from './accounts-select.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule, MatSelectModule, MatAutocompleteModule, MatInputModule } from '@angular/material';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('AccountsSelectComponent', () => {
  let component: AccountsSelectComponent;
  let fixture: ComponentFixture<AccountsSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AccountsSelectComponent],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatSelectModule,
        MatProgressSpinnerModule,
        MatAutocompleteModule,
        MatInputModule,
        FormsModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountsSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
