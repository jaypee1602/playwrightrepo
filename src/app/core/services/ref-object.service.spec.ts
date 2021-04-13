import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';
import { UtilsService, RefObjectService } from '@app/core/services';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('Service: RefObject', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [UtilsService],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
      ],
    }),
  );

  it('should be created', () => {
    const service: RefObjectService = TestBed.inject(RefObjectService);
    expect(service).toBeTruthy();
  });
});
