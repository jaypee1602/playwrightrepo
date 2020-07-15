import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {DocumentDialogComponent} from './document-dialog.component';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';
import {MatIconModule} from '@angular/material';

describe('DocumentDialogComponent', () => {
  let component: DocumentDialogComponent;
  let fixture: ComponentFixture<DocumentDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DocumentDialogComponent, DocumentDialogComponent],
      imports: [
        MatIconModule,
        FilePreviewModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
