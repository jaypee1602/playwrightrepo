import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PauseDialogComponent} from './pause-dialog.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';

describe('PauseDialogComponent', () => {
  let component: PauseDialogComponent;
  let fixture: ComponentFixture<PauseDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PauseDialogComponent],
      imports: [
        BrowserAnimationsModule,
        TextareaFieldModule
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
