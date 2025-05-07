import { SharedTestModule } from '@app/shared/shared.module';
import { MAT_SNACK_BAR_DATA, MatSnackBar } from '@angular/material/snack-bar';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { generateMockInfoUnit } from '@app/shared/models';
import { InfoUnitPauseContainerComponent } from '@app/shared/components/infoUnit/info-unit-pause/info-unit-pause.container';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';
import { ApolloTestingModule } from 'apollo-angular/testing';

describe('InfoUnitPauseContainer', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitPauseContainerComponent,
    imports: [
      HttpClientModule,
      TextareaFieldModule,
      ApolloTestingModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
    providers: [
      {
        provide: MatSnackBar,
        useValue: {},
      },
      {
        provide: MAT_SNACK_BAR_DATA,
        useValue: {},
      },
    ],
  });

  let spectator: Spectator<InfoUnitPauseContainerComponent>;
  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with refObjects', () => {
    spectator.setInput('infoUnit', generateMockInfoUnit());

    expect(spectator.fixture).toMatchSnapshot();
  });
});
