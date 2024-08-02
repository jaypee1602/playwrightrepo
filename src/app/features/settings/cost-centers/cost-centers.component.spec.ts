import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialogModule } from '@angular/material/dialog';
import { CostCentersGridComponent } from '@app/features/settings/cost-centers/cost-centers-grid/cost-centers-grid.component';
import { UpsertCostCenterComponent } from '@app/features/settings/cost-centers/upsert-cost-center/upsert-cost-center.component';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CostCentersComponent } from './cost-centers.component';

describe('CostCentersComponent', () => {
  let component: CostCentersComponent;
  let fixture: ComponentFixture<CostCentersComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        MatDialogModule,
        RefObjectSelectModule,
        CardViewModule,
        CardViewModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
        TealUIModule,
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
      declarations: [CostCentersComponent, CostCentersGridComponent, UpsertCostCenterComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CostCentersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
