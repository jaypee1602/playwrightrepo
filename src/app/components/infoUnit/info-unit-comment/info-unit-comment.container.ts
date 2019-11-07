import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {InformationUnit} from '@app/core/models';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from './info-unit-comment.actions';
import {
  getIsCreating,
  getComments,
  getIsBusy
} from './info-unit-comment.selectors';
import {getUsersAll, getUsersIsLoading, getMyUserIsLoading, getMyUser} from '@app/core/entities';
import {UsersActions} from '@app/core/entities/users';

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
    this.store.dispatch(UsersActions.UsersLoad());
    this.store.dispatch(UsersActions.MyUserLoad());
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
        isCreating$: this.store.select(getIsCreating)
      }
    });

    const subscribtionClick = dialogRef.componentInstance.saveClick.subscribe(
      (commentText) => {
        this.store.dispatch(actions.infoUnitCommentAdd({ infoUnitId, commentText }));
      },
    );
    const subscribtionDelete = dialogRef.componentInstance.deleteClick.subscribe(
      (commentId) => {
        this.store.dispatch(actions.infoUnitCommentDelete({ infoUnitId, commentId }));
      }
    );
    const subscribtionClose = dialogRef.afterClosed().subscribe(() => {
      subscribtionClick.unsubscribe();
      subscribtionDelete.unsubscribe();
      subscribtionClose.unsubscribe();
    });
  }
}
