import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UpsertPartnerComponent} from './upsert-partner.component';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('UpsertPartnerComponent', () => {
  let component: UpsertPartnerComponent;
  let fixture: ComponentFixture<UpsertPartnerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UpsertPartnerComponent],
      imports: [
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        PartnerFieldsModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertPartnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
