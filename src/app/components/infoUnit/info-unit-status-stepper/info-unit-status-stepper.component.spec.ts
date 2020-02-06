import {InfoUnitStatusStepperComponent} from './info-unit-status-stepper.component';
import {MatStepperModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

export enum Steps {
  PreRegistration = 0,
  Partners = 1,
  DetailsRegistration = 2
}

describe('InfoUnitStatusStepperComponent', () => {

  const createComponent = createComponentFactory({
    component: InfoUnitStatusStepperComponent,
    declarations: [InfoUnitStatusStepperComponent],
    imports: [
      BrowserAnimationsModule,
      MatStepperModule
    ]
  });

  let spectator: Spectator<InfoUnitStatusStepperComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set currentStep when status input is set', () => {
    const component = spectator.component;

    spectator.setInput('status', 50);
    expect(component.currentStep).toBe(Steps.PreRegistration);

    spectator.setInput('status', 100);
    expect(component.currentStep).toBe(Steps.Partners);

    spectator.setInput('status', 150);
    expect(component.currentStep).toBe(Steps.DetailsRegistration);

    spectator.setInput('status', 250);
    expect(component.currentStep).toBe(Steps.DetailsRegistration);
  });
});
