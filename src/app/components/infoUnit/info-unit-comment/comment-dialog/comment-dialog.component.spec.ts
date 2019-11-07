import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CommentDialogComponent} from './comment-dialog.component';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {MatIconModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { MAT_DIALOG_DATA } from '@angular/material';
import { of } from 'rxjs';
import {MatDialogModule} from '@angular/material';

const dialogData = {
  comments$: of([]),
  isBusy$: of(true),
  users$: of([]),
  myUserIsLoading$: of(true),
  myUser$: of({ id: 1 }),
  isUsersLoading$: of(true),
  isCreating$: of(true)
};

describe('CommentDialogComponent', () => {
  let component: CommentDialogComponent;
  let fixture: ComponentFixture<CommentDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CommentDialogComponent],
      imports: [
        BrowserAnimationsModule,
        CommentFormModule,
        MatIconModule,
        MatDialogModule
      ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: dialogData }
      ],
    })
      .compileComponents();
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
