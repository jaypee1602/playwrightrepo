import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {RefObjectComponent} from './ref-object.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatIconModule, MatInputModule, MatProgressSpinnerModule, MatSelectModule, MatTooltipModule} from '@angular/material';

describe('RefObjectComponent', () => {
  let component: RefObjectComponent;
  let fixture: ComponentFixture<RefObjectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RefObjectComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        MatIconModule,
        MatTooltipModule,
        MatProgressSpinnerModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RefObjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
