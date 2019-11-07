import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CancelTransactionDialogComponent} from './cancel-transaction-dialog.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';

describe('CancelTransactionDialogComponent', () => {
  let component: CancelTransactionDialogComponent;
  let fixture: ComponentFixture<CancelTransactionDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CancelTransactionDialogComponent],
      imports: [
        BrowserAnimationsModule,
        TextareaFieldModule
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
