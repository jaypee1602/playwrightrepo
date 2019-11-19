import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {RefObjectSelectComponent} from './ref-object-select.component';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {ButtonModule} from '@app/components/button/button.module';
import {ConfirmDialogService} from '@app/core/services';
import {MatDialogModule} from '@angular/material';

describe('RefObjectSelectComponent', () => {
  let component: RefObjectSelectComponent;
  let fixture: ComponentFixture<RefObjectSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RefObjectSelectComponent],
      imports: [
        ReactiveFormsModule,
        MatSelectModule,
        MatProgressSpinnerModule,
        ButtonModule,
        MatDialogModule
      ],
      providers: [ConfirmDialogService]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RefObjectSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
