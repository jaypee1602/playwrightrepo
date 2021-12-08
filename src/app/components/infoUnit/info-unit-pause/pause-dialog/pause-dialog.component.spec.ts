import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TextareaFieldModule } from '@app/components/forms/textarea-field/textarea-field.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { By } from '@angular/platform-browser';
import { PauseDialogComponent } from './pause-dialog.component';

describe('PauseDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: PauseDialogComponent,
    declarations: [PauseDialogComponent],
    imports: [
      BrowserAnimationsModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      TextareaFieldModule,
    ],
  });

  let spectator: Spectator<PauseDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should emit saveClick event, with note, on click button', () => {
    const { component } = spectator;
    const { fixture } = spectator;

    const inputValue = 'Foo bar baz';

    spectator.typeInElement(inputValue, spectator.query('textarea'));

    jest.spyOn(component.saveClick, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.save-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.commentText).toContain(inputValue);
    expect(component.saveClick.emit).toHaveBeenCalledTimes(1);
    expect(component.saveClick.emit).toHaveBeenCalledWith({
      commentText: inputValue,
    });
  });
});
