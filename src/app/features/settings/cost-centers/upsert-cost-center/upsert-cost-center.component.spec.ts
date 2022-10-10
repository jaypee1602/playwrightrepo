import { SharedTestModule } from '@app/shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { UpsertCostCenterComponent } from './upsert-cost-center.component';

describe('UpsertCostCenterComponent', () => {
  const createComponent = createComponentFactory({
    component: UpsertCostCenterComponent,
    declarations: [UpsertCostCenterComponent],
    imports: [BrowserAnimationsModule, SharedTestModule.forRoot(), TranslateModule.forRoot(), TealUIModule],
  });

  let spectator: Spectator<UpsertCostCenterComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
