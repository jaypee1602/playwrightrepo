import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { UserService } from '@app/shared/services/local';
import { PauseDialogComponent } from './pause-dialog.component';

describe('PauseDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: PauseDialogComponent,
    declarations: [PauseDialogComponent],
    imports: [
      BrowserAnimationsModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      TextareaFieldModule,
    ],
    providers: [UserService],
  });

  let spectator: Spectator<PauseDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
