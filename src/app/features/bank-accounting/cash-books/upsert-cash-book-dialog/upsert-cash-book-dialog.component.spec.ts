import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CashBookFieldsComponent } from '@app/features/bank-accounting/cash-books/cash-book-fields/cash-book-fields.component';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { UpsertCashBookDialogComponent } from './upsert-cash-book-dialog.component';

describe('CreateCashBookDialogComponent', () => {
  let component: UpsertCashBookDialogComponent;
  let fixture: ComponentFixture<UpsertCashBookDialogComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [UpsertCashBookDialogComponent, CashBookFieldsComponent],
        imports: [
          BrowserAnimationsModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
          RefObjectSelectModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertCashBookDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
