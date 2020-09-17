import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService, NotificationService} from '@app/core/services';
import {ForwardDialogComponent} from './forward-dialog/forward-dialog.component';
import * as actions from '@app/components/infoUnit/info-unit-comment/info-unit-comment.actions';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';

@Component({
  selector: 'do-infoUnit-forward-container',
  templateUrl: './info-unit-forward.container.html'
})
export class InfoUnitForwardContainer implements OnInit {

  @Input() infoUnit: InformationUnit;

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService,
    private notificationService: NotificationService
  ) {
  }

  ngOnInit() {
  }

  openDialog() {
    const dialogRef = this.dialog.open(ForwardDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.infoUnit.processingUserIds
    });

    // Used nesting subscription for handling next action after error request
    dialogRef.componentInstance.onSaveClick.subscribe(
      ({commentText, processingUserIds}) => {
        // status should be included on saving (backend need)
        this.infoUnitService.save({id: this.infoUnit.id, processingUserIds, status: this.infoUnit.status}).subscribe(
          () => {
            if (commentText) {
              this.store.dispatch(actions.infoUnitCommentAdd({ infoUnitId: this.infoUnit.id, commentText }));
            }
            dialogRef.componentInstance.onSaveClick.unsubscribe();
            return dialogRef.close();
          },
          error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
        );
      },
    );
  }
}

