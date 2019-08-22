import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CommentDialogComponent} from './comment-dialog.component';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {MatProgressBarModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('CommentDialogComponent', () => {
  let component: CommentDialogComponent;
  let fixture: ComponentFixture<CommentDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CommentDialogComponent],
      imports: [
        BrowserAnimationsModule,
        CommentFormModule,
        MatProgressBarModule
      ]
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
