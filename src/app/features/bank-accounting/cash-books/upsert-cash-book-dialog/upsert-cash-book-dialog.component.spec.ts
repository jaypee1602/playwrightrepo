import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { UpsertCashBookDialogComponent } from './upsert-cash-book-dialog.component';
import { CashBookFieldsComponent } from '../cash-book-fields/cash-book-fields.component';

describe('CreateCashBookDialogComponent', () => {
  let component: UpsertCashBookDialogComponent;
  let fixture: ComponentFixture<UpsertCashBookDialogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [UpsertCashBookDialogComponent, CashBookFieldsComponent],
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
        RefObjectSelectModule,
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertCashBookDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
