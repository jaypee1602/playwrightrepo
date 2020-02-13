import {CancelTransactionDialogComponent} from './cancel-transaction-dialog.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';

describe('CancelTransactionDialogComponent', () => {

  const createComponent = createComponentFactory({
    component: CancelTransactionDialogComponent,
    declarations: [CancelTransactionDialogComponent],
    imports: [
      BrowserAnimationsModule,
      TextareaFieldModule
    ]
  });

  let spectator: Spectator<CancelTransactionDialogComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should emit onCancelTransactionClick event, with cancelText, on click button', () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

    const cancelText = 'Foo bar baz';

    spectator.typeInElement(cancelText, spectator.query('textarea'));

    spyOn(component.onCancelTransactionClick, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.save-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.cancelText).toContain(cancelText);
    expect(component.onCancelTransactionClick.emit).toHaveBeenCalledTimes(1);
    expect(component.onCancelTransactionClick.emit).toHaveBeenCalledWith({cancelText});
  });
});
