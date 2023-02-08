import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { MatchingDialogComponent } from './matching-dialog.component';

describe('MatchingDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: MatchingDialogComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    declarations: [MatchingDialogComponent],
  });

  let spectator: Spectator<MatchingDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
