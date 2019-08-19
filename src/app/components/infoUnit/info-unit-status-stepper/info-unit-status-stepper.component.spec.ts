import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoUnitStatusStepperComponent } from './info-unit-status-stepper.component';

describe('InfoUnitStatusStepperComponent', () => {
  let component: InfoUnitStatusStepperComponent;
  let fixture: ComponentFixture<InfoUnitStatusStepperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InfoUnitStatusStepperComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InfoUnitStatusStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
