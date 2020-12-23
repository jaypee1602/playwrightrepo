import { SharedTestModule } from './../../../shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { ManualBookingFormComponent } from './manual-booking-form.component';

import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

import {ManualBookingFormModule} from './manual-booking-form.module';

import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';

registerLocaleData(localeDe);

describe('ManualBookingFormComponent', () => {
  const createComponent = createComponentFactory({
    component: ManualBookingFormComponent,
    imports: [
      ManualBookingFormModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ],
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

  // it('should match snapshot when tytle is set', () => {
  //   let output;
  //   spectator.output('commentSubmit').subscribe(result => output = result);
  //   spectator.detectChanges();

  //   expect(output).toMatchSnapshot();
  // });
});
