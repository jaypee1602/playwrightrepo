import { TestBed } from '@angular/core/testing';

import { InfoUnitService } from './info-unit.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';

describe('InfoUnitService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [
      HttpClientModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
    ]
  }));

  it('should be created', () => {
    const service: InfoUnitService = TestBed.get(InfoUnitService);
    expect(service).toBeTruthy();
  });
});
