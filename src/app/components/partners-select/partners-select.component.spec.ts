import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PartnersSelectComponent} from './partners-select.component';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {ReactiveFormsModule} from '@angular/forms';

describe('PartnersSelectComponent', () => {
  let component: PartnersSelectComponent;
  let fixture: ComponentFixture<PartnersSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PartnersSelectComponent],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatSelectModule,
        MatProgressSpinnerModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnersSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
