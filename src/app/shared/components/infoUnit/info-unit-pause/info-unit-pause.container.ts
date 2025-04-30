import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { InfoUnitService, NotificationService } from '@app/shared/services/local';
import { Store } from '@ngrx/store';
import * as UnifiedProcessViewActions from '@app/store/unified-process-view/unifiedProcessView.actions';
import { InformationUnit, State } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { PauseDialogComponent } from './pause-dialog/pause-dialog.component';
import { catchError, lastValueFrom, of } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-info-unit-pause-container',
  templateUrl: './info-unit-pause.container.html',
  styleUrls: ['./info-unit-pause.container.scss'],
})
export class InfoUnitPauseContainerComponent {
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
    private translate: TranslateService,
  ) {}

  async openDialog() {
    const { id, status } = this._infoUnit;
    if (this.isPaused) {
      await lastValueFrom(
        this.infoUnitService.save({ id, status, paused: false }).pipe(
          untilDestroyed(this),
          catchError((error) => {
            this.notificationService.open(
              error.message || error,
              this.translate.instant('notifications.fail'),
              'snackbar-fail',
            );
            return of(false);
          }),
        ),
      );
    }

    const dialogRef = this.dialog.open(PauseDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    // Used nesting subscription for handling next action after error request
    dialogRef.componentInstance.saveClick.pipe(untilDestroyed(this)).subscribe(({ commentText }) => {
      this.infoUnitService
        .save({ id, status, paused: true })
        .pipe(untilDestroyed(this))
        .subscribe(
          () => {
            this.store.dispatch(
              UnifiedProcessViewActions.infoUnitCommentAdd({
                infoUnitId: this._infoUnit.id,
                commentText,
              }),
            );
            dialogRef.componentInstance.saveClick.unsubscribe();
            return dialogRef.close();
          },
          (error) =>
            this.notificationService.open(
              error.message || error,
              this.translate.instant('notifications.fail'),
              'snackbar-fail',
            ),
        );
    });
  }
}
