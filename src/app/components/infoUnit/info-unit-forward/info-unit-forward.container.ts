import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService} from '@app/core/services';
import {ForwardDialogComponent} from './forward-dialog/forward-dialog.component';
import {switchMap} from 'rxjs/operators';

@Component({
  selector: 'do-infoUnit-forward-container',
  templateUrl: './info-unit-forward.container.html'
})
export class InfoUnitForwardContainer implements OnInit {
  @Input() infoUnit: InformationUnit;

  constructor(
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService
  ) {
  }

  ngOnInit() {
  }

  openDialog() {
    const dialogRef = this.dialog.open(ForwardDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    dialogRef.componentInstance.onSaveClick.pipe(
      switchMap(({note}) => this.infoUnitService.save({...this.infoUnit, note})),
    ).subscribe(() => dialogRef.close());
  }
}

