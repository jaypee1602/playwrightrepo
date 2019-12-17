import {FileUploadContainer} from './file-upload.container';
import { MatDialogModule } from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {ButtonModule} from '@app/components/button/button.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';

describe('FileUploadContainer', () => {
  const createComponent = createComponentFactory({
    component: FileUploadContainer,
    imports: [
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      MatDialogModule,
      ButtonModule,
      HttpClientModule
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
