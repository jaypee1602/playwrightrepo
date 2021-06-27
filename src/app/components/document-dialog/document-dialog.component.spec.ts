import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';
import { MatIconModule } from '@angular/material/icon';
import { SharedTestModule } from '@app/shared/shared.module';
import { DocumentDialogComponent } from './document-dialog.component';

describe('DocumentDialogComponent', () => {
  let component: DocumentDialogComponent;
  let fixture: ComponentFixture<DocumentDialogComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [DocumentDialogComponent, DocumentDialogComponent],
        imports: [MatIconModule, FilePreviewModule, SharedTestModule.forRoot()],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
