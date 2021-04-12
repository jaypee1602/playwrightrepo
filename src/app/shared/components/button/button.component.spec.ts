import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { ComponentsModule } from '../components.module';
import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  const createComponent = createComponentFactory({
    component: ButtonComponent,
    imports: [ComponentsModule],
    declareComponent: false,
  });

  let spectator: Spectator<ButtonComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot with known type', () => {
    spectator.setInput('type', 'comment');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when disabled', () => {
    spectator.setInput('disabled', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should contain disabled button when disabled', () => {
    spectator.setInput('disabled', true);
    expect('button').toBeDisabled();
  });

  it('should match snapshot color param passed', () => {
    spectator.setInput('color', 'accent');
    expect(spectator.fixture).toMatchSnapshot();
  });
});
