import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {DateTypesComponent} from './date-types.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatChipsModule, MatDatepickerModule, MatInputModule, MatNativeDateModule, MatSelectModule} from '@angular/material';
import {DirectivesModule} from '@app/core/directives/directives.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('DateTypesComponent', () => {
  let component: DateTypesComponent;
  let fixture: ComponentFixture<DateTypesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DateTypesComponent],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        MatDatepickerModule,
        MatChipsModule,
        DirectivesModule,
        MatNativeDateModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DateTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
