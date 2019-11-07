import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CancelTransactionDialogComponent} from './cancel-transaction-dialog.component';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('CancelTransactionDialogComponent', () => {
  let component: CancelTransactionDialogComponent;
  let fixture: ComponentFixture<CancelTransactionDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CancelTransactionDialogComponent],
      imports: [
        BrowserAnimationsModule,
        CommentFormModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CancelTransactionDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
