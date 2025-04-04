import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveFormsModule } from '@angular/forms';
import { SharedTestModule } from '@app/shared/shared.module';
import { APP_BASE_HREF } from '@angular/common';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PartnerFieldsComponent } from './partner-fields.component';
import { BookingAccountService } from '@app/shared/services/graphql';
import { ApolloTestingModule } from 'apollo-angular/testing';

describe('PartnerFieldsComponent', () => {
  let component: PartnerFieldsComponent;
  let fixture: ComponentFixture<PartnerFieldsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PartnerFieldsComponent],
      imports: [ReactiveFormsModule, SharedTestModule, ApolloTestingModule],
      providers: [
        { provide: APP_BASE_HREF, useValue: '/' },
        InfoUnitFacadeService,
        BookingAccountService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnerFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
