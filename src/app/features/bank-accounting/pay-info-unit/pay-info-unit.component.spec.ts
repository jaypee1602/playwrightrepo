import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PayInfoUnitComponent} from './pay-info-unit.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {MatProgressSpinnerModule} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';

describe('PayInfoUnitComponent', () => {
  let component: PayInfoUnitComponent;
  let fixture: ComponentFixture<PayInfoUnitComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PayInfoUnitComponent],
      imports: [
        RouterModule.forRoot([]),
        MatProgressSpinnerModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        InfoUnitGridModule,
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PayInfoUnitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
