import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { ScheduleGridComponent } from './schedule-grid.component';
import { ScheduleGridModule } from './schedule-grid.module';

describe('ScheduleGridComponent', () => {
  const createComponent = createComponentFactory({
    component: ScheduleGridComponent,
    imports: [
      ScheduleGridModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<ScheduleGridComponent>;

  beforeEach(() => (spectator = createComponent()));

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });
});
