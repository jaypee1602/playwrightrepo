import { SharedTestModule } from './../../../shared/shared.module';
import {
  MAT_SNACK_BAR_DATA,
  MatSnackBar,
} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {InfoUnitForwardContainer} from '@app/components/infoUnit/info-unit-forward/info-unit-forward.container';
import {ButtonModule} from '@app/components/button/button.module';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {generateMockInfoUnit} from '@app/core/models';
import { TranslateModule } from '@ngx-translate/core';

describe('InfoUnitForwardContainer', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitForwardContainer,
    imports: [
      ButtonModule,
      TextareaFieldModule,
      UsersSelectModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      HttpClientModule,
    ],
    providers: [{
      provide: MatSnackBar,
      useValue: {}
    }, {
      provide: MAT_SNACK_BAR_DATA,
      useValue: {}
    }],
  });

  let spectator: Spectator<InfoUnitForwardContainer>;
  beforeEach(() => spectator = createComponent());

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
