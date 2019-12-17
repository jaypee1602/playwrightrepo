import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {ImportBankDialogComponent} from './import-bank-dialog.component';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatDialogModule} from '@angular/material';

describe('ImportBankDialogComponent', () => {
  let component: ImportBankDialogComponent;
  let fixture: ComponentFixture<ImportBankDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ImportBankDialogComponent],
      imports: [
        BrowserAnimationsModule,
        BankSearchSelectModule,
        MatDialogModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ImportBankDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
