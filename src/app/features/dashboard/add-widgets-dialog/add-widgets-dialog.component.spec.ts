import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {AddWidgetsDialogComponent} from './add-widgets-dialog.component';
import {MatCheckboxModule} from '@angular/material';
import {FormsModule} from '@angular/forms';

describe('AddWidgetDialogComponent', () => {
  let component: AddWidgetsDialogComponent;
  let fixture: ComponentFixture<AddWidgetsDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AddWidgetsDialogComponent],
      imports: [
        FormsModule,
        MatCheckboxModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddWidgetsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
