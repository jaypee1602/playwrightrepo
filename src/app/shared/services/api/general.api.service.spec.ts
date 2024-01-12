import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local/local-store.service';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { GeneralApiService } from './general.api.service';

describe('ApiService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [HttpClientModule, ApolloTestingModule],
      providers: [LocalStoreService],
    }),
  );

  it('should be created', () => {
    const service: GeneralApiService = TestBed.inject(GeneralApiService);
    expect(service).toBeTruthy();
  });
});
