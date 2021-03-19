import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { TextareaFieldComponent } from './textarea-field.component';
import { TextareaFieldModule } from './textarea-field.module';

describe('TextareaFieldComponent', () => {
  const createComponent = createComponentFactory({
    component: TextareaFieldComponent,
    imports: [TextareaFieldModule],
    declareComponent: false,
  });

  let spectator: Spectator<TextareaFieldComponent>;

  beforeEach(() => (spectator = createComponent()));

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should contain label according title that was set', () => {
    spectator.setInput({
      title: 'Test Title',
    });
    expect(spectator.query('mat-label')).toHaveText('Test Title');
  });

  it('should contain label according title that was set', () => {
    let output;
    spectator
      .output('onCommentChange')
      .subscribe(
        (result: { target: { value: string } }) =>
          (output = result.target.value),
      );
    spectator.typeInElement('Foo bar baz', spectator.query('textarea'));
    expect(output).toContain('Foo bar baz');
  });
});
