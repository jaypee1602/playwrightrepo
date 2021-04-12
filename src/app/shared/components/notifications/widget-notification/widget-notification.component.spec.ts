import { TranslateModule } from '@ngx-translate/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { ComponentsModule } from '../../components.module';
import { WidgetNotificationComponent } from './widget-notification.component';

describe('NotificationComponent', () => {
  const createComponent = createComponentFactory({
    component: WidgetNotificationComponent,
    imports: [ComponentsModule, TranslateModule.forRoot()],
    providers: [
      {
        provide: MatSnackBarRef,
        useValue: {},
      },
      {
        provide: MAT_SNACK_BAR_DATA,
        useValue: {},
      },
    ],
    declareComponent: false,
  });

  let spectator: Spectator<WidgetNotificationComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should match snapshot without params', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});

describe('NotificationComponent', () => {
  const createComponent = createComponentFactory({
    component: WidgetNotificationComponent,
    imports: [ComponentsModule, TranslateModule.forRoot()],
    providers: [
      {
        provide: MatSnackBarRef,
        useValue: {},
      },
      {
        provide: MAT_SNACK_BAR_DATA,
        useValue: { action: 'action name' },
      },
    ],
    declareComponent: false,
  });

  let spectator: Spectator<WidgetNotificationComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should match snapshot with action name', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
