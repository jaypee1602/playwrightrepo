import { TestBed } from '@angular/core/testing';

import { LocalStoreService } from './local-store.service';

describe('StoreService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: LocalStoreService = TestBed.inject(LocalStoreService);
    expect(service).toBeTruthy();
  });
});
