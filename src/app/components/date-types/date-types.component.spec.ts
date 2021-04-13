import { TranslateModule } from '@ngx-translate/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MatNativeDateModule } from '@angular/material/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { DateTypesComponent } from './date-types.component';

describe('DateTypesComponent', () => {
  let component: DateTypesComponent;
  let fixture: ComponentFixture<DateTypesComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [DateTypesComponent],
        imports: [
          BrowserAnimationsModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
          MatNativeDateModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(DateTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
