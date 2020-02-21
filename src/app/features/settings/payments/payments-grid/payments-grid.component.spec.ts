import {PaymentsGridComponent} from './payments-grid.component';
import {MatIconModule, MatInputModule, MatTableModule} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {generateMockPaymentAccounts, PaymentAccount} from '@app/core/models';

describe('PaymentGridComponent', () => {

  const createComponent = createComponentFactory({
    component: PaymentsGridComponent,
    imports: [
      MatTableModule,
      MatInputModule,
      MatIconModule
    ]
  });

  let spectator: Spectator<PaymentsGridComponent>;

  beforeEach(() => spectator = createComponent());

  const payments: PaymentAccount[] = generateMockPaymentAccounts();

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when payments input is set', () => {
    const component = spectator.component;

    spectator.setInput('payments', payments);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(payments);
  });

  it('should not set values to table when payments=null', () => {
    const component = spectator.component;

    spectator.setInput('payments', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });

  it('should set filter value when filter input is set', () => {
    const component = spectator.component;
    const filter = 'some value';

    spectator.setInput('payments', payments);
    spectator.setInput('filter', filter);

    expect(component.dataSource.filter).toBe(filter);
  });

  it('should set filter to default value when filter=null', () => {
    const component = spectator.component;

    spectator.setInput('payments', payments);
    spectator.setInput('filter', null);

    expect(component.dataSource.filter).toBe('');
  });
});
