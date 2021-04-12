import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { HttpClientModule } from '@angular/common/http';
import { FileUploadContainer } from './file-upload.container';

describe('FileUploadContainer', () => {
  const createComponent = createComponentFactory({
    component: FileUploadContainer,
    imports: [
      SharedTestModule.forRoot(),
      MatDialogModule,
      HttpClientModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
  });

  let spectator: Spectator<FileUploadContainer>;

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
