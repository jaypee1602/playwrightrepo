import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { DetailsRegistrationFormModule } from './details-registration-form.module';
import { DetailsRegistrationFormComponent } from './details-registration-form.component';

registerLocaleData(localeDe);

const fb = new FormBuilder();

const formGroup: FormGroup = fb.group({
  accounting: fb.group({
    dueDate: [null, Validators.required],
    documentDate: [null, Validators.required],
    preliminaryVatReturnDate: fb.group({
      year: [null, Validators.required],
      month: [null, Validators.required],
    }),
    serviceDateStart: [null, Validators.required],
    serviceDateEnd: [null],
    currency: ['EUR', Validators.required],
  }),
  positions: fb.array([]),
});

describe('DetailsRegistrationFormComponent', () => {
  const createComponent = createComponentFactory({
    component: DetailsRegistrationFormComponent,
    imports: [
      DetailsRegistrationFormModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<DetailsRegistrationFormComponent>;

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

  it('should match snapshot when isLoading=true', () => {
    spectator.setInput({
      isLoading: true,
    });
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when defaultCost1 and defaultCost2 are set', () => {
    spectator.setInput({
      defaultCost1: { id: 1, name: 'defaultCost1' },
      defaultCost2: { id: 2, name: 'defaultCost2' },
    });
    expect(spectator.fixture).toMatchSnapshot();
  });
});
