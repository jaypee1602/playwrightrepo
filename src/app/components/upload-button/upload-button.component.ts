import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UploadFileData } from '@app/core/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-upload-button',
  templateUrl: './upload-button.component.html',
  styleUrls: ['./upload-button.component.scss'],
})
export class UploadButtonComponent {
  files: File[];

  @Input() label: string;

  @Input() multiple = true;

  @Input() accept: string;

  @Input() filesState: Observable<UploadFileData>[];

  @Output() changeFiles = new EventEmitter<File[]>();

  onSelectFiles(files: File[]): void {
    if (files && files.length) {
      this.files = files;
      this.changeFiles.emit(this.files);
    }
  }
}
