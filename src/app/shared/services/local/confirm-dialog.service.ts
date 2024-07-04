import { TranslateService } from '@ngx-translate/core';
import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { filter, switchMap } from 'rxjs/operators';
import { Observable, ObservableInput } from 'rxjs';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class ConfirmDialogService {
  private confirmButtonLabel = 'views.dialogues.confirmButtonLabel';

  private cancelButtonLabel = 'views.dialogues.cancelButtonLabel';

  constructor(
    private dialog: MatDialog,
    private translateService: TranslateService,
  ) {}

  open(
    title: string,
    confirmButtonLabel = this.confirmButtonLabel,
    cancelButtonLabel = this.cancelButtonLabel,
    customClass?: string,
    textContent?: string,
    isLogoutMode?: boolean,
    customCancelButtonClass?: string,
  ): Observable<boolean> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: ['dialog-centered', customClass],
      data: {
        isLogoutMode,
        text: this.translateService.instant(title),
        confirmButtonLabel: this.translateService.instant(confirmButtonLabel),
        cancelButtonLabel: this.translateService.instant(cancelButtonLabel),
        customCancelButtonClass,
        textContent: textContent ? this.translateService.instant(textContent) : null,
      },
    });
    return dialogRef.afterClosed();
  }

  info(title: string, confirmButtonLabel = this.confirmButtonLabel): Observable<void> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: {
        text: this.translateService.instant(title),
        confirmButtonLabel: this.translateService.instant(confirmButtonLabel),
        infoMode: true,
      },
    });
    return dialogRef.afterClosed();
  }

  openWithLink(
    title: string,
    linkObj: { linkText: string; linkParam: number; helpText: string },
    confirmButtonLabel = this.confirmButtonLabel,
    cancelButtonLabel = this.cancelButtonLabel,
  ): Observable<void> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: {
        text: this.translateService.instant(title),
        confirmButtonLabel: this.translateService.instant(confirmButtonLabel),
        cancelButtonLabel: this.translateService.instant(cancelButtonLabel),
        linkObj: {
          ...linkObj,
          linkText: linkObj.linkText ? this.translateService.instant(linkObj.linkText) : linkObj.linkText,
        },
      },
    });
    return dialogRef.afterClosed();
  }

  afterConfirm(
    title: string,
    action: (value: boolean, index: number) => ObservableInput<unknown>,
    customClass?: string,
  ): Observable<unknown> {
    return this.open(
      this.translateService.instant(title),
      this.confirmButtonLabel,
      this.cancelButtonLabel,
      customClass,
    ).pipe(
      filter((toDelete) => toDelete),
      switchMap(action),
    );
  }
}
