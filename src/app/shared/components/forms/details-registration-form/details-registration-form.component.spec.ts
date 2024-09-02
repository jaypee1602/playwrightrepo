import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DetailsRegistrationFormModule } from './details-registration-form.module';
import { DetailsRegistrationFormComponent } from './details-registration-form.component';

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
    imports: [DetailsRegistrationFormModule, SharedTestModule.forRoot(), TranslateModule.forRoot()],
    providers: [provideHttpClient(), provideHttpClientTesting()],
    declareComponent: false,
  });

  let spectator: Spectator<DetailsRegistrationFormComponent>;

  beforeEach(() => {
    spectator = createComponent({
      props: {
        formGroup,
      },
    });
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  xit('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  xit('should match snapshot when isLoading=true', () => {
    spectator.setInput({
      isLoading: true,
    });
    expect(spectator.fixture).toMatchSnapshot();
  });

  xit('should match snapshot when defaultCost1Id and defaultCost2Id are set', () => {
    spectator.setInput({
      defaultCost1Id: 1,
      defaultCost2Id: 2,
    });
    expect(spectator.fixture).toMatchSnapshot();
  });
});
