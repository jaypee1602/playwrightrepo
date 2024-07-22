import { TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { SharedTestModule } from '@app/shared/shared.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PartnerService } from './partner.service';
import { UtilsService } from './utils.service';

describe('Service: Partner', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [UtilsService, provideHttpClient(), provideHttpClientTesting()],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        ApolloTestingModule,
        SharedTestModule.forRoot(),
      ],
    }),
  );

  it('should be created', () => {
    const service: PartnerService = TestBed.inject(PartnerService);
    expect(service).toBeTruthy();
  });
});
