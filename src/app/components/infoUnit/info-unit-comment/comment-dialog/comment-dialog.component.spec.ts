import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentFormModule } from '@app/components/forms/comment-form/comment-form.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { of } from 'rxjs';

import { UserService } from '@app/core/services/user.service';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { CommentDialogComponent } from './comment-dialog.component';

const dialogData = {
  comments$: of([]),
  isBusy$: of(true),
  users$: of([]),
  myUserIsLoading$: of(true),
  myUser$: of({ id: 1 }),
  isUsersLoading$: of(true),
  isCreating$: of(true),
};

describe('CommentDialogComponent', () => {
  let component: CommentDialogComponent;
  let fixture: ComponentFixture<CommentDialogComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [CommentDialogComponent],
        imports: [
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          BrowserAnimationsModule,
          CommentFormModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
        ],
        providers: [
          { provide: MAT_DIALOG_DATA, useValue: dialogData },
          UserService,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(CommentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
