import { SharedTestModule } from './../../../../shared/shared.module';
import {UpsertCostCenterComponent} from './upsert-cost-center.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';

describe('UpsertCostCenterComponent', () => {

  const createComponent = createComponentFactory({
    component: UpsertCostCenterComponent,
    declarations: [UpsertCostCenterComponent],
    imports: [
      BrowserAnimationsModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot()
    ]
  });

  let spectator: Spectator<UpsertCostCenterComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });
});
