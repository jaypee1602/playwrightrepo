import { TranslateService } from '@ngx-translate/core';
import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { filter, switchMap } from 'rxjs/operators';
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
    title,
    confirmButtonLabel = this.confirmButtonLabel,
    cancelButtonLabel = this.cancelButtonLabel,
  ) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: {
        text: this.translateService.instant(title),
        confirmButtonLabel: this.translateService.instant(confirmButtonLabel),
        cancelButtonLabel: this.translateService.instant(cancelButtonLabel),
      },
    });
    return dialogRef.afterClosed();
  }

  info(title, confirmButtonLabel = this.confirmButtonLabel) {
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
    title,
    linkObj,
    confirmButtonLabel = this.confirmButtonLabel,
    cancelButtonLabel = this.cancelButtonLabel,
  ) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: {
        text: this.translateService.instant(title),
        confirmButtonLabel: this.translateService.instant(confirmButtonLabel),
        cancelButtonLabel: this.translateService.instant(cancelButtonLabel),
        linkObj: {
          ...linkObj,
          linkText: linkObj.linkText
            ? this.translateService.instant(linkObj.linkText)
            : linkObj.linkText,
        },
      },
    });
    return dialogRef.afterClosed();
  }

  afterConfirm(title, action) {
    return this.open(this.translateService.instant(title)).pipe(
      filter((toDelete) => toDelete),
      switchMap(action),
    );
  }
}
