import {TestBed} from '@angular/core/testing';
import {ImportBankDialogComponent} from './import-bank-dialog.component';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatDialogModule, MatDialogRef} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import { TranslateModule } from '@ngx-translate/core';

describe('ImportBankDialogComponent', () => {

  const dialogMock = {
    close: () => { }
  };

  const createComponent = createComponentFactory({
    component: ImportBankDialogComponent,
    declarations: [ImportBankDialogComponent],
    imports: [
      BrowserAnimationsModule,
      BankSearchSelectModule,
      MatDialogModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      TranslateModule.forRoot(),
      RefObjectSelectModule
    ],
    providers: [
      {
        provide: MatDialogRef,
        useValue: dialogMock
      }
    ]
  });

  let spectator: Spectator<ImportBankDialogComponent>;

  beforeEach(() =>  spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should emit onImportBank event on click button', async () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

    component.selectedBankId = 1;
    spyOn(component.onImportBank, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.import-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.onImportBank.emit).toHaveBeenCalledTimes(1);
  });
});
