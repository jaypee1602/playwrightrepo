import { TranslateModule } from '@ngx-translate/core';
import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {MonthSelectComponent} from './month-select.component';
import { SharedTestModule } from '@app/shared/shared.module';

describe('MonthSelectComponent', () => {
  let component: MonthSelectComponent;
  let fixture: ComponentFixture<MonthSelectComponent>;

  beforeEach(waitForAsync(() => {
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
