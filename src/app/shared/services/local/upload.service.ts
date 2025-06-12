import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

import { Observable, of, Subject } from 'rxjs';
import { catchError, shareReplay, tap } from 'rxjs/operators';

import { NgxImageCompressService } from 'ngx-image-compress';

import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '@app/auth/services/auth.service';
import { routesList } from '@app/shared/constants';
import { SPEED_FLOW } from '@app/shared/constants/store.constants';
import { MINIMUM_PAGE_SIZE } from '@app/shared/grapql/graphql-types';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { NotificationService } from '@app/shared/services/local/notification.service';
import { TranslateService } from '@ngx-translate/core';
import { InfoUnitCreate, InfoUnitStatusString, UploadFileData } from '../../models';
import { LocalStoreService } from './local-store.service';

const E_INVOICE_PROCESS_ERROR = 'notifications.eInvoiceProcessError';

@Injectable({
  providedIn: 'root',
})
export class UploadService {
  closeUpload = new Subject<boolean>();

  constructor(
    private http: HttpClient,
    private router: Router,
    private imageCompress: NgxImageCompressService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private route: ActivatedRoute,
    private authService: AuthService,
    private storeService: LocalStoreService,
    private notificationService: NotificationService,
    private translateService: TranslateService,
  ) {}

  public deleteFile(fileId: string): Observable<void> {
    const token = this.authService.decodedAccessToken || this.storeService.retrieve();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    const url = `${environment.api().filesApi}/${fileId}`;
    return this.http.delete(url, { headers }).pipe(
      catchError((error) => {
        return of(error);
      }),
      shareReplay(1),
    );
  }

  private uploadFile(data: UploadFileData): Observable<UploadFileData> {
    const { file, infoUnitCreateDTO } = data;

    const fd = new FormData();

    fd.append('source', 'WEB_UPLOAD');
    fd.append('file', file, file.name);

    const infoUnitCreate = new Blob([JSON.stringify(infoUnitCreateDTO)], {
      type: 'application/json',
    });
    fd.append('infoUnitCreateDTO', infoUnitCreate);

    const token = this.authService.decodedAccessToken || this.storeService.retrieve();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.post(environment.api().filesApi, fd, { headers }).pipe(
      catchError((error) => {
        return of(error);
      }),
      shareReplay(1),
    );
  }

  public uploadFiles(data: {
    files: File[];
    infoUnitCreateDTO: InfoUnitCreate;
    skipRedirect?: boolean;
    speedFlow?: boolean;
  }): Observable<UploadFileData>[] {
    let uploadFailed = false;
    let countRequests = 0;
    const { files, infoUnitCreateDTO, speedFlow } = data;
    const filesArray = [...files];
    const filesLength = filesArray.length;
    return filesArray.map((file) =>
      this.uploadFile({ file, infoUnitCreateDTO }).pipe(
        catchError((error) => {
          uploadFailed = true;
          return of(error?.message);
        }),
        tap((success) => {
          if (success.additionalInformation && success.additionalInformation === 'einvoice.process.error') {
            this.notificationService.info(this.translateService.instant(E_INVOICE_PROCESS_ERROR));
          }
          countRequests += 1;
          const isUpvPage = this.router?.url.includes(routesList.unifiedProcessView);
          if (countRequests === filesLength) {
            if (success.file.id && !data.skipRedirect) {
              const pageSize = +this.route.snapshot.queryParams.size || MINIMUM_PAGE_SIZE;
              if (speedFlow) {
                sessionStorage.setItem(SPEED_FLOW, success.file.id);
              }
              this.infoUnitFacadeService.navigateToUPVPageWithIntoUnitId(
                InfoUnitStatusString.UPLOADED,
                InfoUnitStatusString.SERVICE_VALIDATED,
                success.infoUnitId,
                isUpvPage ? pageSize : MINIMUM_PAGE_SIZE,
              );
            }
            if (!uploadFailed) {
              this.closeUpload.next(true);
            }
          }
        }),
        shareReplay(1),
      ),
    );
  }

  public compressImages(images: File[]): Promise<File[]> {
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

  public compressImage(imageDataURL: string, { name: fileName, type }): Promise<File> {
    return this.imageCompress.compressFile(imageDataURL, -1, 50, 50).then((base64) =>
      fetch(base64)
        .then((img) => img.blob())
        .then((blob) => new File([blob], fileName, { type })),
    );
  }
}
