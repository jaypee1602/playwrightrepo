import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import {BankSearchSelectComponent} from './bank-search-select.component';
import {GenericTypeAheadSelectModule} from '../type-ahead-select/type-ahead-select.module';
import {By} from '@angular/platform-browser';

describe('BankSearchSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: BankSearchSelectComponent,
    imports: [GenericTypeAheadSelectModule],
  });

  let spectator: Spectator<BankSearchSelectComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with label', () => {
    spectator.setInput('label', 'test label');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when isLoading=true', () => {
    spectator.setInput('isLoading', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should react to search input', async () => {
    spyOn(spectator.component.searchTextChange, 'emit');

    const fixture = spectator.fixture;
    const inputElement = fixture.debugElement.query(By.css('input')); // Returns DebugElement
    inputElement.nativeElement.dispatchEvent(new Event('focusin'));
    inputElement.nativeElement.value = 'search text';
    inputElement.nativeElement.dispatchEvent(new Event('input'));

    await fixture.whenStable();
    fixture.detectChanges();

    expect(spectator.fixture).toMatchSnapshot();
  });
});
