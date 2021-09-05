import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { MatchingsGridComponent } from './matchings-grid.component';

describe('MatchingsGridComponent', () => {
  const createComponent = createComponentFactory({
    component: MatchingsGridComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
  });

  let spectator: Spectator<MatchingsGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
