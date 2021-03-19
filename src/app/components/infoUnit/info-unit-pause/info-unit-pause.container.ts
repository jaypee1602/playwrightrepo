import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { InfoUnitService, NotificationService } from '@app/core/services';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as UnifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import { InformationUnit } from '@app/core/models';
import { PauseDialogComponent } from './pause-dialog/pause-dialog.component';

@Component({
  selector: 'do-infoUnit-pause-container',
  templateUrl: './info-unit-pause.container.html',
})
export class InfoUnitPauseContainer {
  _infoUnit: InformationUnit;

  isPaused: boolean;

  @Input() set infoUnit(infoUnit: InformationUnit) {
    if (infoUnit) {
      this._infoUnit = infoUnit;
      this.isPaused = infoUnit.paused;
    }
  }

  constructor(
    private dialog: MatDialog,
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private notificationService: NotificationService,
  ) {}

  openDialog() {
    if (this.isPaused) {
      this.infoUnitService
        .save({ id: this._infoUnit.id, paused: false })
        .subscribe(
          () => {},
          (error) =>
            this.notificationService.open(
              error.message || error,
              'Fail',
              'snackbar-fail',
            ),
        );
      return;
    }

    const dialogRef = this.dialog.open(PauseDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    // Used nesting subscription for handling next action after error request
    dialogRef.componentInstance.onSaveClick.subscribe(({ commentText }) => {
      this.infoUnitService
        .save({ id: this._infoUnit.id, paused: true })
        .subscribe(
          () => {
            this.store.dispatch(
              UnifiedProcessViewActions.infoUnitCommentAdd({
                infoUnitId: this._infoUnit.id,
                commentText,
              }),
            );
            dialogRef.componentInstance.onSaveClick.unsubscribe();
            return dialogRef.close();
          },
          (error) =>
            this.notificationService.open(
              error.message || error,
              'Fail',
              'snackbar-fail',
            ),
        );
    });
  }
}
