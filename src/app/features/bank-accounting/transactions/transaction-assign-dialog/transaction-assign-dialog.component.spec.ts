import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { TaxAccountsSelectModule } from '@app/shared/components/tax-accounts-select/tax-accounts-select.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TransactionAssignDialogComponent } from './transaction-assign-dialog.component';

describe('TransactionAssignDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: TransactionAssignDialogComponent,
    imports: [
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      TaxAccountsSelectModule,
      NumberInputModule,
      ApolloTestingModule,
    ],
    declarations: [TransactionAssignDialogComponent],
    providers: [{ provide: MAT_DIALOG_DATA, useValue: {} }, provideHttpClient(), provideHttpClientTesting()],
  });

  let spectator: Spectator<TransactionAssignDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
