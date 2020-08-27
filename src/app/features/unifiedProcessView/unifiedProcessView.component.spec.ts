import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UnifiedProcessViewComponent} from './unifiedProcessView.component';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {InfoUnitFormModule} from '@app/components/infoUnit/info-unit-form/info-unit-form.module';
import {InfoUnitFilePreviewModule} from '@app/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import {ButtonModule} from '@app/components/button/button.module';
import {InfoUnitForwardModule} from '@app/components/infoUnit/info-unit-forward/info-unit-forward.module';
import {InfoUnitCommentModule} from '@app/components/infoUnit/info-unit-comment/info-unit-comment.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';
import {MatProgressSpinnerModule, MatSnackBarModule} from '@angular/material';
import {InfoUnitPauseModule} from '@app/components/infoUnit/info-unit-pause/info-unit-pause.module';
import {FileUploadModule} from '@app/components/file-upload/file-upload.module';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';

describe('UnifiedProcessViewComponent', () => {
  let component: UnifiedProcessViewComponent;
  let fixture: ComponentFixture<UnifiedProcessViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UnifiedProcessViewComponent],
      imports: [
        HttpClientModule,
        RouterModule.forRoot([]),
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        InfoUnitFilePreviewModule,
        InfoUnitFormModule,
        InfoUnitGridModule,
        InfoUnitForwardModule,
        InfoUnitCommentModule,
        InfoUnitPauseModule,
        ButtonModule,
        MatSnackBarModule,
        MatProgressSpinnerModule,
        FileUploadModule
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UnifiedProcessViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
