import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from './../../../../shared/shared.module';
import {PauseDialogComponent} from './pause-dialog.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';

describe('PauseDialogComponent', () => {

  const createComponent = createComponentFactory({
    component: PauseDialogComponent,
    declarations: [PauseDialogComponent],
    imports: [
      BrowserAnimationsModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      TextareaFieldModule
    ]
  });

  let spectator: Spectator<PauseDialogComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should emit onSaveClick event, with note, on click button', () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

    const inputValue = 'Foo bar baz';

    spectator.typeInElement(inputValue, spectator.query('textarea'));

    spyOn(component.onSaveClick, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.save-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.commentText).toContain(inputValue);
    expect(component.onSaveClick.emit).toHaveBeenCalledTimes(1);
    expect(component.onSaveClick.emit).toHaveBeenCalledWith({commentText: inputValue});
  });
});
