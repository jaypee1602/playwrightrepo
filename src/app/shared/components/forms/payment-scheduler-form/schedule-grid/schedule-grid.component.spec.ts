import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { ScheduleGridComponent } from './schedule-grid.component';
import { ScheduleGridModule } from './schedule-grid.module';

describe('ScheduleGridComponent', () => {
  const createComponent = createComponentFactory({
    component: ScheduleGridComponent,
    providers: [provideHttpClient(), provideHttpClientTesting()],
    imports: [ScheduleGridModule, SharedTestModule.forRoot(), TranslateModule.forRoot(), ApolloTestingModule],
    declareComponent: false,
  });

  let spectator: Spectator<ScheduleGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });
});
