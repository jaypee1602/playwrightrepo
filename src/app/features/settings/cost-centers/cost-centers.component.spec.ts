import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CostCentersComponent} from './cost-centers.component';
import {
  MatButtonModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatRadioModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {CostCentersGridComponent} from '@app/features/settings/cost-centers/cost-centers-grid/cost-centers-grid.component';
import {UpsertCostCenterComponent} from '@app/features/settings/cost-centers/upsert-cost-center/upsert-cost-center.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('CostCentersComponent', () => {
  let component: CostCentersComponent;
  let fixture: ComponentFixture<CostCentersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        BrowserAnimationsModule,
        FormsModule,
        ReactiveFormsModule,
        MatProgressSpinnerModule,
        RefObjectSelectModule,
        CardViewModule,
        MatTableModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatSortModule,
        MatRadioModule,
        CardViewModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ],
      declarations: [
        CostCentersComponent,
        CostCentersGridComponent,
        UpsertCostCenterComponent
      ]
    })
      .compileComponents();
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
