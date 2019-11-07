import {Component, Input, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material';
import {PauseDialogComponent} from './pause-dialog/pause-dialog.component';
import {InfoUnitService, NotificationService} from '@app/core/services';
import {InformationUnit} from '@app/core/models';

@Component({
  selector: 'do-infoUnit-pause-container',
  templateUrl: './info-unit-pause.container.html'
})
export class InfoUnitPauseContainer implements OnInit {

  _infoUnit: InformationUnit;
  isPaused: boolean;

  @Input() set infoUnit(infoUnit: InformationUnit) {
    if (infoUnit) {
      this._infoUnit = infoUnit;
      this.isPaused = infoUnit.isPaused;
    }
  }

  constructor(
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService,
    private notificationService: NotificationService
  ) {
  }

  ngOnInit() {
  }

  openDialog() {

    if (this.isPaused) {
      this.infoUnitService.save({id: this._infoUnit.id, isPaused: false}).subscribe(
        () => {
        },
        error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
      );
      return;
    }

    const dialogRef = this.dialog.open(PauseDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    // Used nesting subscription for handling next action after error request
    dialogRef.componentInstance.onSaveClick.subscribe(
      ({note}) => {
        this.infoUnitService.save({id: this._infoUnit.id, note, isPaused: true}).subscribe(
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
