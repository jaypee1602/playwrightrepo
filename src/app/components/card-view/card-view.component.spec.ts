import {CardViewComponent} from './card-view.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';
import {CommonModule} from '@angular/common';
import {MatCardModule} from '@angular/material';
import {ButtonModule} from '@app/components/button/button.module';

describe('CardViewComponent', () => {
  const createComponent = createComponentFactory({
    component: CardViewComponent,
    imports: [
      CommonModule,
      MatCardModule,
      ButtonModule,
    ],
  });

  let spectator: Spectator<CardViewComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with title', () => {
    spectator.setInput('title', 'test title');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when showButton=true', () => {
    spectator.setInput('showButton', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when showButton=false', () => {
    spectator.setInput('showButton', false);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should react to star btn click', async () => {
    spyOn(spectator.component.onRemoveWidget, 'emit');

    const fixture = spectator.fixture;
    spectator.setInput('showButton', true);
    const inputElement = fixture.debugElement.query(By.css('button'));
    inputElement.nativeElement.click();

    await fixture.whenStable();
    fixture.detectChanges();

    expect(spectator.component.onRemoveWidget.emit).toHaveBeenCalledTimes(1);
  });
});
