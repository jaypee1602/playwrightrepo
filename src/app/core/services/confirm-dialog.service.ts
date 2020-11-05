import {Injectable} from '@angular/core';
import {MatDialog} from '@angular/material';
import {filter, switchMap} from 'rxjs/operators';
import {ConfirmDialogComponent} from '@app/components/confirm-dialog/confirm-dialog.component';

@Injectable({
  providedIn: 'root'
})
export class ConfirmDialogService {

  constructor(private dialog: MatDialog) {
  }

  open(title, confirmButtonLabel?, cancelButtonLabel?) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: { text: title, confirmButtonLabel, cancelButtonLabel }
    });
    return dialogRef.afterClosed();
  }

  info(title, confirmButtonLabel?) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: { text: title, confirmButtonLabel, isInfoMode: true }
    });
    return dialogRef.afterClosed();
  }

  openWithLink(title, linkObj, confirmButtonLabel?, cancelButtonLabel?) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: { text: title, linkObj, confirmButtonLabel, cancelButtonLabel }
    });
    return dialogRef.afterClosed();
  }

  afterConfirm(title, action) {
    return this.open(title).pipe(
      filter(toDelete => toDelete),
      switchMap(action)
    );
  }
}
