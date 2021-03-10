import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import { Observable } from 'rxjs';
import * as actions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import {getIsCreatingComment, getComments, getIsBusy} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {InformationUnit, InformationUnitComment} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-infoUnit-comment-container',
  templateUrl: './info-unit-comment.container.html',
  styleUrls: ['./info-unit-comment.container.scss']
})
export class InfoUnitCommentContainer implements OnInit {

  @Input() infoUnit: InformationUnit;
  comments$: Observable<InformationUnitComment[]>;

  constructor(
    private dialog: MatDialog,
    private readonly store: Store<State>,
  ) {
    this.comments$ = this.store.select(getComments);
  }

  ngOnInit() {
  }

  openDialog() {
    const infoUnitId = this.infoUnit.id;
    const dialogRef = this.dialog.open(CommentDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: {
        comments$: this.comments$,
        isBusy$: this.store.select(getIsBusy),
        isCreating$: this.store.select(getIsCreatingComment)
      }
    });

    const subscriptionClick = dialogRef.componentInstance.saveClick
      .pipe(untilDestroyed(this))
      .subscribe(
        commentText => {
          this.store.dispatch(actions.infoUnitCommentAdd({ infoUnitId, commentText }));
        },
      );
    const subscriptionClose = dialogRef.afterClosed()
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        subscriptionClick.unsubscribe();
        subscriptionClose.unsubscribe();
      });
  }
}
