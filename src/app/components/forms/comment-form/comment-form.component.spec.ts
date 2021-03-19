import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CommentFormComponent } from './comment-form.component';

import { CommentFormModule } from './comment-form.module';

describe('CommentFormComponent', () => {
  const createComponent = createComponentFactory({
    component: CommentFormComponent,
    imports: [CommentFormModule],
    mocks: [ConfirmDialogService],
    declareComponent: false,
  });

  let spectator: Spectator<CommentFormComponent>;

  beforeEach(
    () =>
      (spectator = createComponent({
        detectChanges: false, // skip initial change detection
      })),
  );

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when isSending=true', () => {
    spectator.setInput({
      isSending: true,
    });
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when tytle is set', () => {
    spectator.setInput({
      title: 'My title',
    });
    expect(spectator.fixture).toMatchSnapshot();
  });

  // it('should match snapshot when tytle is set', () => {
  //   let output;
  //   spectator.output('commentSubmit').subscribe(result => output = result);
  //   spectator.detectChanges();

  //   expect(output).toMatchSnapshot();
  // });
});
