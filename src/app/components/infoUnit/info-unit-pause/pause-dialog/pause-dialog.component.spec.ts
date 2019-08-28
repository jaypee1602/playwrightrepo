import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PauseDialogComponent} from './pause-dialog.component';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('PauseDialogComponent', () => {
  let component: PauseDialogComponent;
  let fixture: ComponentFixture<PauseDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PauseDialogComponent],
      imports: [
        BrowserAnimationsModule,
        CommentFormModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PauseDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
