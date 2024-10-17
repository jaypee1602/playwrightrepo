import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { ScheduleGridModule } from '@app/shared/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { SummaryDialogComponent } from './summary-dialog.component';

describe('SummaryDialogComponent', () => {
  let component: SummaryDialogComponent;
  let fixture: ComponentFixture<SummaryDialogComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [SummaryDialogComponent],
        imports: [
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
          ScheduleGridModule,
          ApolloTestingModule,
        ],
        providers: [
          { provide: MAT_DIALOG_DATA, useValue: {} },
          provideHttpClient(),
          provideHttpClientTesting(),
        ],
      }).compileComponents();
    }),
    10000,
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(SummaryDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
