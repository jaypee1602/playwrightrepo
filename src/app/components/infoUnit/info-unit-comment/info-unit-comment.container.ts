import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService} from '@app/core/services';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import {switchMap} from 'rxjs/operators';

@Component({
  selector: 'do-infoUnit-comment-container',
  templateUrl: './info-unit-comment.container.html'
})
export class InfoUnitCommentContainer implements OnInit {
  @Input() infoUnit: InformationUnit;

  constructor(
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService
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
      switchMap(({note}) => this.infoUnitService.comment(this.infoUnit, note)),
    ).subscribe(() => dialogRef.close());
  }
}
