import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CommonModule } from '@angular/common';
import { FilePreviewComponent } from './file-preview.component';

describe('FilePreviewComponent', () => {
  const createComponent = createComponentFactory({
    component: FilePreviewComponent,
    imports: [CommonModule, ReactiveFormsModule, MatSelectModule],
  });

  let spectator: Spectator<FilePreviewComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot with url param', () => {
    spectator.setInput('url', 'testUrl.com');
    expect(spectator.fixture).toMatchSnapshot();
  });
});
