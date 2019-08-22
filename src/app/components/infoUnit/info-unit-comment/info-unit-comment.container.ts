import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService, NotificationService} from '@app/core/services';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';

@Component({
  selector: 'do-infoUnit-comment-container',
  templateUrl: './info-unit-comment.container.html'
})
export class InfoUnitCommentContainer implements OnInit {
  @Input() infoUnit: InformationUnit;

  constructor(
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService,
    private notificationService: NotificationService
  ) {
  }

  ngOnInit() {
  }

  openDialog() {
    const dialogRef = this.dialog.open(CommentDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    // Used nesting subscription for handling next action after request with error
    dialogRef.componentInstance.onSaveClick.subscribe(
      ({note}) => {
        this.infoUnitService.comment(this.infoUnit, note).subscribe(
          () => {
            dialogRef.componentInstance.onSaveClick.unsubscribe();
            return dialogRef.close();
          },
          error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
        );
      },
    );
  }
}
