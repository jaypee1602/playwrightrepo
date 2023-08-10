import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { UploadButtonComponent } from './upload-button.component';

describe('UploadButtonComponent', () => {
  const createComponent = createComponentFactory({
    component: UploadButtonComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), TealUIModule],
  });

  let spectator: Spectator<UploadButtonComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
