import { BankSearchSelectModule } from '@app/components/bank-search/bank-search-select.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { ImportBankDialogComponent } from './import-bank-dialog.component';

describe('ImportBankDialogComponent', () => {
  const dialogMock = {
    close: () => {},
  };

  const createComponent = createComponentFactory({
    component: ImportBankDialogComponent,
    declarations: [ImportBankDialogComponent],
    imports: [
      BrowserAnimationsModule,
      BankSearchSelectModule,
      MatDialogModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      TranslateModule.forRoot(),
    ],
    providers: [
      {
        provide: MatDialogRef,
        useValue: dialogMock,
      },
    ],
  });

  let spectator: Spectator<ImportBankDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  xit('should emit importBank event on click button', async () => {
    const { component } = spectator;
    const { fixture } = spectator;

    component.selectedBankId = 1;
    jest.spyOn(component.importBank, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.import-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.importBank.emit).toHaveBeenCalledTimes(1);
  });
});
