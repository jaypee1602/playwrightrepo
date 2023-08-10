import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ViewMatchingDialogComponent } from './view-matching-dialog.component';

describe('ViewMatchingDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: ViewMatchingDialogComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), InfoUnitGridModule],
    declarations: [ViewMatchingDialogComponent],
    providers: [{ provide: MAT_DIALOG_DATA, useValue: {} }],
  });

  let spectator: Spectator<ViewMatchingDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
