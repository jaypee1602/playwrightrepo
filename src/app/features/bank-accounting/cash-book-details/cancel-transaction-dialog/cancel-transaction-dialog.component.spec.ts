import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TextareaFieldModule } from '@app/components/forms/textarea-field/textarea-field.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { By } from '@angular/platform-browser';
import { CancelTransactionDialogComponent } from './cancel-transaction-dialog.component';

describe('CancelTransactionDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: CancelTransactionDialogComponent,
    declarations: [CancelTransactionDialogComponent],
    imports: [BrowserAnimationsModule, TextareaFieldModule],
  });

  let spectator: Spectator<CancelTransactionDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should emit cancelTransactionClick event, with cancelText, on click button', () => {
    const { component } = spectator;
    const { fixture } = spectator;

    const cancelText = 'Foo bar baz';

    spectator.typeInElement(cancelText, spectator.query('textarea'));

    jest.spyOn(component.cancelTransactionClick, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.save-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.cancelText).toContain(cancelText);
    expect(component.cancelTransactionClick.emit).toHaveBeenCalledTimes(1);
    expect(component.cancelTransactionClick.emit).toHaveBeenCalledWith({
      cancelText,
    });
  });
});
