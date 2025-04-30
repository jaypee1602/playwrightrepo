import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpClientModule } from '@angular/common/http';
import { FileUploadContainerComponent } from './file-upload.container';

describe('FileUploadContainerComponent', () => {
  const createComponent = createComponentFactory({
    component: FileUploadContainerComponent,
    imports: [
      SharedTestModule.forRoot(),
      MatDialogModule,
      HttpClientModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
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
