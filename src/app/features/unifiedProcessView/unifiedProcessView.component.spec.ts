import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { InfoUnitFormModule } from '@app/components/infoUnit/info-unit-form/info-unit-form.module';
import { InfoUnitFilePreviewModule } from '@app/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { InfoUnitForwardModule } from '@app/components/infoUnit/info-unit-forward/info-unit-forward.module';
import { InfoUnitCommentModule } from '@app/components/infoUnit/info-unit-comment/info-unit-comment.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { InfoUnitPauseModule } from '@app/components/infoUnit/info-unit-pause/info-unit-pause.module';
import { FileUploadModule } from '@app/components/file-upload/file-upload.module';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { UnifiedProcessViewComponent } from './unifiedProcessView.component';

describe('UnifiedProcessViewComponent', () => {
  let component: UnifiedProcessViewComponent;
  let fixture: ComponentFixture<UnifiedProcessViewComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [UnifiedProcessViewComponent],
        imports: [
          SharedTestModule.forRoot(),
          MatDialogModule,
          MatSnackBarModule,
          RouterModule.forRoot([]),
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          InfoUnitFilePreviewModule,
          InfoUnitFormModule,
          InfoUnitGridModule,
          InfoUnitForwardModule,
          InfoUnitCommentModule,
          InfoUnitPauseModule,
          FileUploadModule,
        ],
        providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(UnifiedProcessViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
