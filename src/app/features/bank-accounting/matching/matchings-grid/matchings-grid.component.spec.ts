import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { MatchingsGridComponent } from './matchings-grid.component';
import { MatchingTransactionsGridComponent } from '../matching-transactions-grid/matching-transactions-grid.component';

describe('MatchingsGridComponent', () => {
  const createComponent = createComponentFactory({
    declarations: [MatchingTransactionsGridComponent],
    component: MatchingsGridComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), InfoUnitGridModule],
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
