import { TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { SharedTestModule } from '@app/shared/shared.module';
import { PartnerService } from './partner.service';
import { UtilsService } from './utils.service';

describe('Service: Partner', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [UtilsService],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        SharedTestModule.forRoot(),
      ],
    }),
  );

  it('should be created', () => {
    const service: PartnerService = TestBed.inject(PartnerService);
    expect(service).toBeTruthy();
  });
});
