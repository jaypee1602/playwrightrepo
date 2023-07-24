import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';
import { UtilsService, RefObjectService } from '@app/shared/services/local';
import { GeneralApiService } from '@app/shared/services/api';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpClientModule } from '@angular/common/http';

describe('Service: RefObject', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [UtilsService, GeneralApiService],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
        HttpClientModule,
      ],
    }),
  );

  it('should be created', () => {
    const service: RefObjectService = TestBed.inject(RefObjectService);
    expect(service).toBeTruthy();
  });
});
