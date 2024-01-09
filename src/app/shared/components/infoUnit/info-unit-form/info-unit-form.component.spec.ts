import { MatDialogModule } from '@angular/material/dialog';
import { PreRegistrationFormModule } from '@app/shared/components/forms/pre-registration-form/pre-registration-form.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { PartnerFieldsModule } from '@app/shared/components/forms/partner-fields/partner-fields.module';
import { DetailsRegistrationFormModule } from '@app/shared/components/forms/details-registration-form/details-registration-form.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { PaymentSchedulerFormModule } from '@app/shared/components/forms/payment-scheduler-form/payment-scheduler-form.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { DetailsRegistrationDatesModule } from '@app/shared/components/forms/details-registration-dates/details-registration-dates.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { ScheduleGridModule } from '../../forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { InfoUnitFormComponent } from './info-unit-form.component';

describe('InfoUnitFormComponent', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitFormComponent,
    imports: [
      SharedTestModule.forRoot(),
      PartnerFieldsModule,
      DetailsRegistrationFormModule,
      PaymentSchedulerFormModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      HttpClientModule,
      MatDialogModule,
      RouterModule.forRoot([]),
      PreRegistrationFormModule,
      PartnersSelectModule,
      DetailsRegistrationDatesModule,
      ScheduleGridModule,
      TealUIModule,
      ApolloTestingModule,
    ],
    providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
  });

  let spectator: Spectator<InfoUnitFormComponent>;
  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
