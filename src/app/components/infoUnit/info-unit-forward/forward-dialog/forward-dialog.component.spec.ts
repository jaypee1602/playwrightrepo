import {ForwardDialogComponent} from './forward-dialog.component';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {ReactiveFormsModule} from '@angular/forms';
import {MatFormFieldModule, MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {By} from '@angular/platform-browser';

describe('ForwardDialogComponent', () => {

  const createComponent = createComponentFactory({
    component: ForwardDialogComponent,
    imports: [
      ReactiveFormsModule,
      MatFormFieldModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      TextareaFieldModule,
      UsersSelectModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
    ],
    declarations: [ForwardDialogComponent],
  });

  let spectator: Spectator<ForwardDialogComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should call onSelectUsers', () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

    spyOn(spectator.component.onSaveClick, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.save-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.onSaveClick.emit).toHaveBeenCalledTimes(1);
  });

  it('should change note value', () => {
    const component = spectator.component;
    const note = 'note';

    spectator.typeInElement(note, spectator.query('textarea'));

    expect(component.commentText).toContain(note);
  });
});
