import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { CancelTransactionDialogComponent } from './cancel-transaction-dialog.component';

describe('CancelTransactionDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: CancelTransactionDialogComponent,
    declarations: [CancelTransactionDialogComponent],
    imports: [BrowserAnimationsModule, TextareaFieldModule, TranslateModule.forRoot()],
  });

  let spectator: Spectator<CancelTransactionDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
