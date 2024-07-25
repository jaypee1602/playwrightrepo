import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PayInfoUnitGridComponent } from './pay-info-unit-grid.component';

describe('PayInfoUnitGridComponent', () => {
  let component: PayInfoUnitGridComponent;
  let fixture: ComponentFixture<PayInfoUnitGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PayInfoUnitGridComponent],
      imports: [
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
        NoopAnimationsModule,
        ApolloTestingModule,
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PayInfoUnitGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
