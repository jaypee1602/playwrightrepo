import {InfoUnitFormComponent} from './info-unit-form.component';
import {InfoUnitStatusStepperModule} from '@app/components/infoUnit/info-unit-status-stepper/info-unit-status-stepper.module';
import {MatDialogModule} from '@angular/material';
import {PreRegistrationFormModule} from '@app/components/forms/pre-registration-form/pre-registration-form.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {DetailsRegistrationFormModule} from '@app/components/forms/details-registration-form/details-registration-form.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';
import {PaymentSchedulerFormModule} from '@app/components/forms/payment-scheduler-form/payment-scheduler-form.module';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {DetailsRegistrationDatesModule} from '@app/components/forms/details-registration-dates/details-registration-dates.module';
import {ScheduleGridModule} from '../../forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { SharedTestModule } from '@app/shared/shared.module';

describe('InfoUnitFormComponent', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitFormComponent,
    imports: [
      InfoUnitStatusStepperModule,
      SharedTestModule.forRoot(),
      PartnerFieldsModule,
      DetailsRegistrationFormModule,
      PaymentSchedulerFormModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      HttpClientModule,
      MatDialogModule,
      RouterModule.forRoot([]),
      PreRegistrationFormModule,
      PartnersSelectModule,
      DetailsRegistrationDatesModule,
      ScheduleGridModule
    ],
    providers: [
      {provide: APP_BASE_HREF, useValue : '/' }
    ],
  });

  let spectator: Spectator<InfoUnitFormComponent>;
  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
