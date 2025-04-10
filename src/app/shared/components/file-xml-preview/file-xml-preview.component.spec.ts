import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CommonModule } from '@angular/common';
import { FileXmlPreviewComponent } from './file-xml-preview.component';

describe('FilePreviewComponent', () => {
  const createComponent = createComponentFactory({
    component: FileXmlPreviewComponent,
    imports: [CommonModule, ReactiveFormsModule, MatSelectModule],
  });

  let spectator: Spectator<FileXmlPreviewComponent>;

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
