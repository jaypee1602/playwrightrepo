import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {SummaryDialogComponent} from './summary-dialog.component';
import {SharedTestModule} from '@app/shared/shared.module';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import {TranslateModule} from '@ngx-translate/core';
import {ScheduleGridModule} from '@app/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';

describe('SummaryDialogComponent', () => {
  let component: SummaryDialogComponent;
  let fixture: ComponentFixture<SummaryDialogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [SummaryDialogComponent],
      imports: [
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
        ScheduleGridModule
      ],
      providers: [
        {provide: MAT_DIALOG_DATA, useValue: {}},
      ],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SummaryDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
