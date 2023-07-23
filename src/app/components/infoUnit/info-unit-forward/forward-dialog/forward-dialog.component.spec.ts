import { SharedTestModule } from '@app/shared/shared.module';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { TextareaFieldModule } from '@app/components/forms/textarea-field/textarea-field.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { TranslateModule } from '@ngx-translate/core';
import { UserService } from '@app/shared/services/local';
import { ForwardDialogComponent } from './forward-dialog.component';

describe('ForwardDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: ForwardDialogComponent,
    providers: [UserService],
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

  it('should change note value', () => {
    const { component } = spectator;
    const note = 'note';

    spectator.typeInElement(note, spectator.query('textarea'));

    expect(component.commentText).toContain(note);
  });
});
