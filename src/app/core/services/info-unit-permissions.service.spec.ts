import {TestBed} from '@angular/core/testing';

import {InfoUnitPermissionsService} from './info-unit-permissions.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('InfoUnitPermissionsService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
    ]
  }));

  it('should be created', () => {
    const service: InfoUnitPermissionsService = TestBed.inject(InfoUnitPermissionsService);
    expect(service).toBeTruthy();
  });
});
