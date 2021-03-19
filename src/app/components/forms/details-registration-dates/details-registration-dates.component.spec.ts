import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { DetailsRegistrationDatesModule } from './details-registration-dates.module';
import { DetailsRegistrationDatesComponent } from './details-registration-dates.component';

registerLocaleData(localeDe);

const fb = new FormBuilder();

const formGroup: FormGroup = fb.group({
  invoiceNumber: [null],
  accounting: fb.group({
    documentDate: [null, Validators.required],
    preliminaryVatReturnDate: fb.group({
      year: [null, Validators.required],
      month: [null, Validators.required],
    }),
    dueDate: [null, Validators.required],
    serviceDateStart: [null, Validators.required],
    serviceDateEnd: [null],
    currency: ['EUR', Validators.required],
  }),
});

describe('DetailsRegistrationDatesComponent', () => {
  const createComponent = createComponentFactory({
    component: DetailsRegistrationDatesComponent,
    imports: [
      DetailsRegistrationDatesModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<DetailsRegistrationDatesComponent>;

  beforeEach(
    () =>
      (spectator = createComponent({
        props: {
          formGroup,
        },
      })),
  );

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
