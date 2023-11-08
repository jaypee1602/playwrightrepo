import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { CostCenterDialogComponent } from './cost-center-dialog.component';

describe('CostCenterDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: CostCenterDialogComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    declarations: [CostCenterDialogComponent],
  });

  let spectator: Spectator<CostCenterDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
