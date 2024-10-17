import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { InfoUnitFormModule } from '@app/shared/components/infoUnit/info-unit-form/info-unit-form.module';
import { InfoUnitFilePreviewModule } from '@app/shared/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { InfoUnitForwardModule } from '@app/shared/components/infoUnit/info-unit-forward/info-unit-forward.module';
import { InfoUnitCommentModule } from '@app/shared/components/infoUnit/info-unit-comment/info-unit-comment.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { InfoUnitPauseModule } from '@app/shared/components/infoUnit/info-unit-pause/info-unit-pause.module';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { UploadService } from '@app/shared/services/local/upload.service';
import { AuthConfigModule } from '@app/auth/auth.module';
import { UnifiedProcessViewComponent } from './unifiedProcessView.component';

describe('UnifiedProcessViewComponent', () => {
  let component: UnifiedProcessViewComponent;
  let fixture: ComponentFixture<UnifiedProcessViewComponent>;

  beforeEach(waitForAsync(() => {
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
        ApolloTestingModule,
        AuthConfigModule,
      ],
      providers: [
        { provide: APP_BASE_HREF, useValue: '/' },
        provideHttpClient(),
        provideHttpClientTesting(),
        UploadService,
      ],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UnifiedProcessViewComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
