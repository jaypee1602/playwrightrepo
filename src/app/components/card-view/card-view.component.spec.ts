import { SharedTestModule } from './../../shared/shared.module';
import {CardViewComponent} from './card-view.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

describe('CardViewComponent', () => {
  const createComponent = createComponentFactory({
    component: CardViewComponent,
    imports: [
      SharedTestModule.forRoot()
    ],
  });

  let spectator: Spectator<CardViewComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with title', () => {
    spectator.setInput('title', 'test title');
    expect(spectator.fixture).toMatchSnapshot();
  });
});
