import { TranslateModule } from '@ngx-translate/core';
import {UtilsService} from './utils.service';
import {TestBed} from '@angular/core/testing';
import {RefObjectService} from './ref-object.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';


describe('Service: RefObject', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [UtilsService],
    imports: [
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      TranslateModule.forRoot()
    ]
  }));

  it('should be created', () => {
    const service: RefObjectService = TestBed.get(RefObjectService);
    expect(service).toBeTruthy();
  });
});
