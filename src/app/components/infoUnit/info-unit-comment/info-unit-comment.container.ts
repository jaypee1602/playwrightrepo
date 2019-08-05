import {Component, OnInit, Input} from '@angular/core';
import {MatDialog, MatDialogRef} from '@angular/material';
import {Store} from '@ngrx/store';
import { InformationUnit } from '@app/core/models';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import * as actions from '@app/core/entities/infoUnits/infoUnits.actions';
import { switchMap, tap } from 'rxjs/operators';

@Component({
  selector: 'do-infoUnit-comment-container',
  templateUrl: './info-unit-comment.container.html'
})
export class InfoUnitCommentContainer implements OnInit {
  @Input() infoUnit: InformationUnit;

  constructor(
    private dialog: MatDialog,
    private store: Store<State>,
    private apiService: ApiService
    ) {
  }

  ngOnInit() {
  }

  openDialog() {
    const dialogRef = this.dialog.open(CommentDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    dialogRef.componentInstance.onSaveClick.pipe(
      switchMap(({ note }) => this.apiService.updateInfoUnit({ ...this.infoUnit, note })),
      tap( infoUnit => this.store.dispatch(
        actions.InfoUnitsUpdateSuccess({ infoUnit, successMessage: 'InfoUnit updated successfully' }))
        )
    )
    .subscribe(() => dialogRef.close());
  }
}
