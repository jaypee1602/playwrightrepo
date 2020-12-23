import {WidgetNotificationComponent} from './widget-notification.component';
import {ButtonModule} from '@app/components/button/button.module';
import {MAT_SNACK_BAR_DATA, MatProgressBarModule, MatSnackBarRef} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

describe('NotificationComponent', () => {
  const createComponent = createComponentFactory({
    component: WidgetNotificationComponent,
    imports: [
      ButtonModule,
      MatProgressBarModule
    ],
    providers: [{
      provide: MatSnackBarRef,
      useValue: {}
    }, {
      provide: MAT_SNACK_BAR_DATA,
      useValue: {}
    }]
  });

  let spectator: Spectator<WidgetNotificationComponent>;

  beforeEach(() => spectator = createComponent());

  it('should match snapshot without params', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});

describe('NotificationComponent', () => {
  const createComponent = createComponentFactory({
    component: WidgetNotificationComponent,
    imports: [
      ButtonModule,
      MatProgressBarModule
    ],
    providers: [{
      provide: MatSnackBarRef,
      useValue: {}
    }, {
      provide: MAT_SNACK_BAR_DATA,
      useValue: {action: 'action name'}
    }]
  });

  let spectator: Spectator<WidgetNotificationComponent>;

  beforeEach(() => spectator = createComponent());

  it('should match snapshot with action name', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
