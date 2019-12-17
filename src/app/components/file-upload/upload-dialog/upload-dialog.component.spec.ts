import {UploadDialogComponent} from './upload-dialog.component';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {MatCheckboxModule, MatDialogModule, MatIconModule, MatProgressBarModule} from '@angular/material';
import {HttpClientModule} from '@angular/common/http';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {FileUploadContainer} from '@app/components/file-upload/file-upload.container';
import {ButtonModule} from '@app/components/button/button.module';

describe('UploadDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: FileUploadContainer,
    imports: [
      HttpClientModule,
      BrowserAnimationsModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      MatIconModule,
      MatProgressBarModule,
      MatCheckboxModule,
      CategoriesSelectModule,
      RefObjectSelectModule,
      PaymentMethodSelectModule,
      MatDialogModule,
      ButtonModule
    ],
  });

  let spectator: Spectator<FileUploadContainer>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
