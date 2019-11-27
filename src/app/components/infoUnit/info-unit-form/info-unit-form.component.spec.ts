import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {InfoUnitFormComponent} from './info-unit-form.component';
import {InfoUnitStatusStepperModule} from '@app/components/infoUnit/info-unit-status-stepper/info-unit-status-stepper.module';
import {MatExpansionModule, MatIconModule, MatProgressSpinnerModule} from '@angular/material';
import {PreRegistrationFormModule} from '@app/components/forms/pre-registration-form/pre-registration-form.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {DetailsRegistrationFormModule} from '@app/components/forms/details-registration-form/details-registration-form.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';
import {ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';

describe('InfoUnitFormComponent', () => {
  let component: InfoUnitFormComponent;
  let fixture: ComponentFixture<InfoUnitFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [InfoUnitFormComponent],
      imports: [
        ReactiveFormsModule,
        HttpClientModule,
        RouterModule.forRoot([]),
        MatExpansionModule,
        MatIconModule,
        MatProgressSpinnerModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        InfoUnitStatusStepperModule,
        PreRegistrationFormModule,
        DetailsRegistrationFormModule,
        PartnersSelectModule,
        PartnerFieldsModule
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InfoUnitFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
