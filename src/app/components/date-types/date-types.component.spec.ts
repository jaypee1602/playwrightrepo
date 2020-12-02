import { TranslateModule } from '@ngx-translate/core';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {DateTypesComponent} from './date-types.component';
import {MatNativeDateModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';

describe('DateTypesComponent', () => {
  let component: DateTypesComponent;
  let fixture: ComponentFixture<DateTypesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DateTypesComponent],
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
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
