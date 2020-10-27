import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import {getIsCreatingComment, getComments, getIsBusy} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {getUsersAll, getUsersIsLoading} from '@app/core/entities';
import {getMyUserIsLoading, getMyUser} from '@app/core/store/user';
import {InformationUnit} from '@app/core/models';

@Component({
  selector: 'do-infoUnit-comment-container',
  templateUrl: './info-unit-comment.container.html'
})
export class InfoUnitCommentContainer implements OnInit {

  @Input() infoUnit: InformationUnit;

  constructor(
    private dialog: MatDialog,
    private readonly store: Store<State>,
  ) {
  }

  ngOnInit() {
  }

  openDialog() {
    const infoUnitId = this.infoUnit.id;
    this.store.dispatch(actions.infoUnitCommentsLoad({ infoUnitId }));
    const dialogRef = this.dialog.open(CommentDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: {
        comments$: this.store.select(getComments),
        isBusy$: this.store.select(getIsBusy),
        users$: this.store.select(getUsersAll),
        myUserIsLoading$: this.store.select(getMyUserIsLoading),
        myUser$: this.store.select(getMyUser),
        isUsersLoading$: this.store.select(getUsersIsLoading),
        isCreating$: this.store.select(getIsCreatingComment)
      }
    });

    const subscriptionClick = dialogRef.componentInstance.saveClick.subscribe(
      commentText => {
        this.store.dispatch(actions.infoUnitCommentAdd({ infoUnitId, commentText }));
      },
    );
    const subscriptionClose = dialogRef.afterClosed().subscribe(() => {
      subscriptionClick.unsubscribe();
      subscriptionClose.unsubscribe();
    });
  }
}
