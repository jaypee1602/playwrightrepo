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

  imageTypes: string[] = ['image/bmp', 'image/jpeg', 'image/png'];

  @Input() label: string;

  @Input() multiple = true;

  @Input() accept: string;

  @Input() filesState: Observable<UploadFileData>[];

  @Input() compressImages: (images: File[]) => Promise<File[]>;

  @Output() changeFiles = new EventEmitter<File[]>();

  async onSelectFiles(files: File[]): Promise<void> {
    const [images, documents] = this.getImagesAndDocuments(files, this.imageTypes);
    if (files && files.length) {
      this.files = this.compressImages
        ? [...(await this.compressImages(images)), ...documents]
        : [...images, ...documents];
      this.changeFiles.emit(this.files);
    }
  }

  private getImagesAndDocuments(files: File[], imageTypes: string[]): File[][] {
    return [...files].reduce(
      ([imgs, docs], img) =>
        imageTypes.includes(img.type) ? [[...imgs, img], docs] : [imgs, [...docs, img]],
      [[], []],
    );
  }
}
