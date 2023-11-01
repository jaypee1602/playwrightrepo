import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { generateMockPartners } from '@app/shared/models';
import { PartnersGridComponent } from './partners-grid.component';

describe('PartnersGridComponent', () => {
  const createComponent = createComponentFactory({
    component: PartnersGridComponent,
    imports: [MatTableModule, MatIconModule, TranslateModule.forRoot()],
  });

  let spectator: Spectator<PartnersGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  const partners = generateMockPartners();

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should set values to table when partners input is set', () => {
    const { component } = spectator;

    spectator.setInput('partners', partners);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(partners);
  });

  it('should not set values to table when partners=null', () => {
    const { component } = spectator;

    spectator.setInput('partners', null);

    expect(component.dataSource).toBeUndefined();
  });
});
