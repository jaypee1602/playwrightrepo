import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {RefObjectSelectComponent} from './ref-object-select.component';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

describe('RefObjectSelectComponent', () => {
  let component: RefObjectSelectComponent;
  let fixture: ComponentFixture<RefObjectSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RefObjectSelectComponent],
      imports: [
        ReactiveFormsModule,
        MatSelectModule,
        MatProgressSpinnerModule
      ]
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
