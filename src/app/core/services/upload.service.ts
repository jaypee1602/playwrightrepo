import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

import { Observable, of } from 'rxjs';
import { catchError, shareReplay, tap } from 'rxjs/operators';

import { NgxImageCompressService } from 'ngx-image-compress';

import { InfoUnitCreate, UploadFileData } from '../models';
import { InfoUnitService } from './info-unit.service';

@Injectable({
  providedIn: 'root',
})
export class UploadService {
  constructor(
    private http: HttpClient,
    private imageCompress: NgxImageCompressService,
    private infoUnitService: InfoUnitService,
  ) {}

  uploadFile(data: UploadFileData): Observable<UploadFileData> {
    const { file, infoUnitCreateDTO } = data;

    const fd = new FormData();

    fd.append('source', 'WEB_UPLOAD');
    fd.append('file', file, file.name);

    const infoUnitCreate = new Blob([JSON.stringify(infoUnitCreateDTO)], {
      type: 'application/json',
    });
    fd.append('infoUnitCreateDTO', infoUnitCreate);

    return this.http.post(environment.api().filesApi, fd).pipe(
      catchError((error) => of(error?.message)),
      shareReplay(1),
    );
  }

  uploadFiles(data: { files: File[]; infoUnitCreateDTO: InfoUnitCreate }): Observable<UploadFileData>[] {
    const { files, infoUnitCreateDTO } = data;
    const filesArray = [...files];
    const lastFileIndex = filesArray.indexOf(filesArray[filesArray.length - 1]);
    return filesArray.map((file, index) =>
      this.uploadFile({ file, infoUnitCreateDTO }).pipe(
        tap(() => {
          if (lastFileIndex === index) {
            this.infoUnitService.loadInfoUnits();
          }
        }),
      ),
    );
  }

  compressImages(images: File[]): Promise<File[]> {
    return Promise.all(
      images.map((image: File) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(image);
          reader.onload = ({ target }) => resolve(this.compressImage(target?.result as string, image));
        });
      }),
    ) as Promise<File[]>;
  }

  compressImage(imageDataURL: string, { name: fileName, type }): Promise<File> {
    return this.imageCompress.compressFile(imageDataURL, -1, 50, 50).then((base64) =>
      fetch(base64)
        .then((img) => img.blob())
        .then((blob) => new File([blob], fileName, { type })),
    );
  }
}
