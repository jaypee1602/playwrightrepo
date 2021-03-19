import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { AddWidgetsDialogComponent } from './add-widgets-dialog.component';

describe('AddWidgetDialogComponent', () => {
  let component: AddWidgetsDialogComponent;
  let fixture: ComponentFixture<AddWidgetsDialogComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [AddWidgetsDialogComponent],
        imports: [FormsModule, MatCheckboxModule],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(AddWidgetsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
