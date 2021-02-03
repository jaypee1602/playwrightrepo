import { TranslateModule } from '@ngx-translate/core';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {MonthSelectComponent} from './month-select.component';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material';
import { SharedTestModule } from '@app/shared/shared.module';

describe('MonthSelectComponent', () => {
  let component: MonthSelectComponent;
  let fixture: ComponentFixture<MonthSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [MonthSelectComponent],
      imports: [
        SharedTestModule.forRoot(),
        TranslateModule.forRoot()
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MonthSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
