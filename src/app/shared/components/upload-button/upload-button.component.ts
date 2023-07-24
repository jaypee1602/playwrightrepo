import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'do-upload-button',
  templateUrl: './upload-button.component.html',
  styleUrls: ['./upload-button.component.scss'],
})
export class UploadButtonComponent {
  files: File[];

  imageTypes: string[] = ['image/bmp', 'image/jpeg', 'image/png'];

  @Input() label: string;

  @Input() multiple = true;

  @Input() accept: string;

  @Output() changeFiles = new EventEmitter<File[]>();

  onSelectFiles(files: File[]): void {
    if (files && files.length) {
      this.files = [...files];
      this.changeFiles.emit(this.files);
    }
  }
}
