import { TestBed } from '@angular/core/testing';

import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpClientModule } from '@angular/common/http';
import { SharedTestModule } from '@app/shared/shared.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { InfoUnitService } from './info-unit.service';

describe('InfoUnitService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        ApolloTestingModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        SharedTestModule.forRoot(),
      ],
    }),
  );

  it('should be created', () => {
    const service: InfoUnitService = TestBed.inject(InfoUnitService);
    expect(service).toBeTruthy();
  });
});
