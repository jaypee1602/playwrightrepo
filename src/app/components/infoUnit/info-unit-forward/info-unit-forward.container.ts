import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { InformationUnit } from '@app/shared/models';
import { InfoUnitService, NotificationService } from '@app/shared/services/local';
import * as UnifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ForwardDialogComponent } from './forward-dialog/forward-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-infoUnit-forward-container',
  templateUrl: './info-unit-forward.container.html',
  styleUrls: ['./info-unit-forward.container.scss'],
})
export class InfoUnitForwardContainer {
  @Input() infoUnit: InformationUnit;

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService,
    private notificationService: NotificationService,
  ) {}

  openDialog(): void {
    const dialogRef = this.dialog.open(ForwardDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.infoUnit.processingUserIds,
    });

    // Used nesting subscription for handling next action after error request
    dialogRef.componentInstance.saveClick
      .pipe(untilDestroyed(this))
      .subscribe(({ commentText, processingUserIds }) => {
        // status should be included on saving (backend need)
        this.infoUnitService
          .save({
            id: this.infoUnit.id,
            processingUserIds,
            status: this.infoUnit.status,
          })
          .pipe(untilDestroyed(this))
          .subscribe(
            () => {
              if (commentText) {
                this.store.dispatch(
                  UnifiedProcessViewActions.infoUnitCommentAdd({
                    infoUnitId: this.infoUnit.id,
                    commentText,
                  }),
                );
              }
              dialogRef.componentInstance.saveClick.unsubscribe();
              return dialogRef.close();
            },
            (error) => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail'),
          );
      });
  }
}
