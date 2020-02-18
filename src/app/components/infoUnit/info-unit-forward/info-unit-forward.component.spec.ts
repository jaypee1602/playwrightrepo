import {
  MAT_SNACK_BAR_DATA,
  MatButtonModule,
  MatDialogModule, MatSnackBar,
} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';
import {ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {InfoUnitForwardContainer} from '@app/components/infoUnit/info-unit-forward/info-unit-forward.container';
import {ButtonModule} from '@app/components/button/button.module';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {generateMockInfoUnits} from '@app/core/models';

describe('InfoUnitForwardContainer', () => {
  const createComponent = createComponentFactory({
    component: InfoUnitForwardContainer,
    imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      MatButtonModule,
      ButtonModule,
      TextareaFieldModule,
      UsersSelectModule,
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
    spectator.setInput('infoUnits', generateMockInfoUnits());

    expect(spectator.fixture).toMatchSnapshot();
  });
});
