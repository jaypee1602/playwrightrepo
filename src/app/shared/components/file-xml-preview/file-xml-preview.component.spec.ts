import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CommonModule } from '@angular/common';
import { FileXmlPreviewComponent } from './file-xml-preview.component';
import { TranslateModule } from '@ngx-translate/core';

describe('FilePreviewComponent', () => {
  const createComponent = createComponentFactory({
    component: FileXmlPreviewComponent,
    imports: [CommonModule, TranslateModule.forRoot()],
  });

  let spectator: Spectator<FileXmlPreviewComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });
});
