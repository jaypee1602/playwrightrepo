import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericTypeAheadSelectComponent } from './type-ahead-select.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule, MatSelectModule, MatAutocompleteModule, MatInputModule } from '@angular/material';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('AccountsSelectComponent', () => {
  let component: GenericTypeAheadSelectComponent<any>;
  let fixture: ComponentFixture<GenericTypeAheadSelectComponent<any>>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GenericTypeAheadSelectComponent],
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
    fixture = TestBed.createComponent(GenericTypeAheadSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
