import { ManualBookingFormComponent } from './manual-booking-form.component';

import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

import {ManualBookingFormModule} from './manual-booking-form.module';

describe('ManualBookingFormComponent', () => {
  const createComponent = createComponentFactory({
    component: ManualBookingFormComponent,
    imports: [ManualBookingFormModule],
    declareComponent: false,
  });

  let spectator: Spectator<ManualBookingFormComponent>;

  beforeEach(() => spectator = createComponent({
    props: {
      isTesting: true
    }
  }));

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when isLoading=true', () => {
    spectator.setInput({
      isLoading: true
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
