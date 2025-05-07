import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UploadFileData } from '@app/shared/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-upload-zone',
  templateUrl: './upload-zone.component.html',
  styleUrls: ['./upload-zone.component.scss'],
})
export class UploadZoneComponent {
  public files: File[];

  public imageTypes: string[] = ['image/bmp', 'image/jpeg', 'image/png'];

  @Input() public label: string;

  @Input() public multiple = true;

  @Input() public accept: string;

  @Input() public filesState: Observable<UploadFileData>[];

  @Input() public importContent: boolean;

  @Input() public compressImages: (images: File[]) => Promise<File[]>;

  @Output() changeFiles = new EventEmitter<File[]>();

  public isLoading(filesState: UploadFileData | undefined) {
    return !filesState;
  }

  public async onSelectFiles(files: File[]): Promise<void> {
    const [images, documents] = this.getImagesAndDocuments(files, this.imageTypes);
    if (files?.length) {
      this.files = this.compressImages ? [...(await this.compressImages(images)), ...documents] : files;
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
