import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PartnersComponent} from './partners.component';
import {PartnersGridComponent} from './partners-grid/partners-grid.component';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {MatDialogModule, MatIconModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
import {UpsertPartnerComponent} from '@app/features/settings/partners/upsert-partner/upsert-partner.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('PartnersComponent', () => {
  let component: PartnersComponent;
  let fixture: ComponentFixture<PartnersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        PartnersComponent,
        PartnersGridComponent,
        UpsertPartnerComponent
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        BrowserAnimationsModule,
        MatTableModule,
        MatIconModule,
        MatDialogModule,
        MatProgressSpinnerModule,
        PartnerFieldsModule,
        CardViewModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
