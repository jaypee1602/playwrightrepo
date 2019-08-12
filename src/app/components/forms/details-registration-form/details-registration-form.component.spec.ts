import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {DetailsRegistrationFormComponent} from './details-registration-form.component';

describe('DetailsRegistrationFormComponent', () => {
  let component: DetailsRegistrationFormComponent;
  let fixture: ComponentFixture<DetailsRegistrationFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DetailsRegistrationFormComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailsRegistrationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
