import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { of } from 'rxjs';

import { UserService } from '@app/shared/services/local/user.service';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { CommentDialogComponent } from './comment-dialog.component';
import { TealUIButtonComponent } from '@teal-ui';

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

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [CommentDialogComponent],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
        TealUIButtonComponent,
      ],
      providers: [{ provide: MAT_DIALOG_DATA, useValue: dialogData }, UserService],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CommentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
