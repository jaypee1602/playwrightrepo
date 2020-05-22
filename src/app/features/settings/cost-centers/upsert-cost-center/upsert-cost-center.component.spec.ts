import {UpsertCostCenterComponent} from './upsert-cost-center.component';
import {MatInputModule, MatProgressSpinnerModule, MatRadioModule} from '@angular/material';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

describe('UpsertCostCenterComponent', () => {

  const createComponent = createComponentFactory({
    component: UpsertCostCenterComponent,
    declarations: [UpsertCostCenterComponent],
    imports: [
      BrowserAnimationsModule,
      ReactiveFormsModule,
      FormsModule,
      MatRadioModule,
      MatProgressSpinnerModule,
      MatInputModule
    ]
  });

  let spectator: Spectator<UpsertCostCenterComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });
});
