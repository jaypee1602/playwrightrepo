import {PartnersGridComponent} from './partners-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {generateMockPartners} from '@app/core/models';

describe('PartnersGridComponent', () => {

  const createComponent = createComponentFactory({
    component: PartnersGridComponent,
    imports: [
      MatTableModule,
      MatIconModule
    ]
  });

  let spectator: Spectator<PartnersGridComponent>;

  beforeEach(() => spectator = createComponent());

  const partners = generateMockPartners() as any;

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when partners input is set', () => {
    const component = spectator.component;

    spectator.setInput('partners', partners);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(partners);
  });

  it('should not set values to table when partners=null', () => {
    const component = spectator.component;

    spectator.setInput('partners', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });
});
