import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { TaxAccountsSelectModule } from '@app/components/tax-accounts-select/tax-accounts-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { TransactionAssignDialogComponent } from './transaction-assign-dialog.component';

describe('TransactionAssignDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: TransactionAssignDialogComponent,
    imports: [
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      RefObjectSelectModule,
      TaxAccountsSelectModule,
      NumberInputModule,
    ],
    declarations: [TransactionAssignDialogComponent],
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
