import { SharedTestModule } from '@app/shared/shared.module';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { TextareaFieldModule } from '@app/components/forms/textarea-field/textarea-field.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { ForwardDialogComponent } from './forward-dialog.component';

describe('ForwardDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: ForwardDialogComponent,
    imports: [
      TextareaFieldModule,
      UsersSelectModule,
      SharedTestModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      TranslateModule.forRoot(),
    ],
    declarations: [ForwardDialogComponent],
  });

  let spectator: Spectator<ForwardDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should call onSelectUsers', () => {
    const { component } = spectator;
    const { fixture } = spectator;

    jest.spyOn(spectator.component.saveClick, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.save-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.saveClick.emit).toHaveBeenCalledTimes(1);
  });

  it('should change note value', () => {
    const { component } = spectator;
    const note = 'note';

    spectator.typeInElement(note, spectator.query('textarea'));

    expect(component.commentText).toContain(note);
  });
});
