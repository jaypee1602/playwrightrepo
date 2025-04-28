import { SharedTestModule } from '@app/shared/shared.module';
import { MAT_SNACK_BAR_DATA, MatSnackBar } from '@angular/material/snack-bar';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpClientModule } from '@angular/common/http';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { InfoUnitForwardContainerComponent } from '@app/shared/components/infoUnit/info-unit-forward/info-unit-forward.container';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { generateMockInfoUnit } from '@app/shared/models';
import { TranslateModule } from '@ngx-translate/core';
import { ApolloTestingModule } from 'apollo-angular/testing';

describe('InfoUnitForwardContainerComponent', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitForwardContainerComponent,
    imports: [
      TextareaFieldModule,
      UsersSelectModule,
      ApolloTestingModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      HttpClientModule,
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

  let spectator: Spectator<InfoUnitForwardContainerComponent>;
  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with infoUnits', () => {
    spectator.setInput('infoUnit', generateMockInfoUnit());

    expect(spectator.fixture).toMatchSnapshot();
  });
});
