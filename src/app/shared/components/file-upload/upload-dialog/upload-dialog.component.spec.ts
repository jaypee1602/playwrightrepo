import { SharedTestModule } from '@app/shared/shared.module';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { FileUploadContainerComponent } from '@app/shared/components/file-upload/file-upload.container';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';

describe('UploadDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: FileUploadContainerComponent,
    imports: [
      HttpClientModule,
      BrowserAnimationsModule,
      SharedTestModule.forRoot(),
      CategoriesSelectModule,
      RefObjectSelectModule,
      PaymentMethodSelectModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      MatDialogModule,
    ],
  });

  let spectator: Spectator<FileUploadContainerComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', async () => {
    expect(spectator.fixture).toMatchSnapshot();
  });
});
