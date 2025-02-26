import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { Position } from '@app/shared/models';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { PositionsGridComponent } from './positions-grid.component';
import { BankAccountsApiService } from '@app/shared/services/api';

class MockBankAccountsApiService {
}

describe('PositionsGridComponent', () => {
  const createComponent = createComponentFactory({
    component: PositionsGridComponent,
    declarations: [PositionsGridComponent],
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    providers: [
      { provide: BankAccountsApiService, useClass: MockBankAccountsApiService },
    ],
  });

  let spectator: Spectator<PositionsGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should set values to table when positions input is set', () => {
    const { component } = spectator;

    const position: Partial<Position>[] = [
      {
        amount: 111,
        id: 1,
      },
    ];

    spectator.setInput('positions', position);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(position);
  });

  it('should not set values to table when positions=null', () => {
    const { component } = spectator;

    spectator.setInput('positions', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });
});
