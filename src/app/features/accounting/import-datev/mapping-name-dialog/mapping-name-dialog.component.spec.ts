import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { MappingNameDialogComponent } from './mapping-name-dialog.component';

describe('MappingNameDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: MappingNameDialogComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    declarations: [MappingNameDialogComponent],
  });

  let spectator: Spectator<MappingNameDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
