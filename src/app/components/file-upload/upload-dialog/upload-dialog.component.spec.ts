import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UploadDialogComponent} from './upload-dialog.component';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {MatIconModule, MatProgressBarModule} from '@angular/material';
import {HttpClientModule} from '@angular/common/http';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('UploadDialogComponent', () => {
  let component: UploadDialogComponent;
  let fixture: ComponentFixture<UploadDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UploadDialogComponent],
      imports: [
        HttpClientModule,
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        MatIconModule,
        MatProgressBarModule,
        CategoriesSelectModule,
        RefObjectSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
