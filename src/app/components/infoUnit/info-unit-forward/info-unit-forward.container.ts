import {Component, OnInit, Input} from '@angular/core';
import {MatDialog} from '@angular/material';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService, NotificationService} from '@app/core/services';
import {ForwardDialogComponent} from './forward-dialog/forward-dialog.component';

@Component({
  selector: 'do-infoUnit-forward-container',
  templateUrl: './info-unit-forward.container.html'
})
export class InfoUnitForwardContainer implements OnInit {

  @Input() infoUnits: InformationUnit[];

  constructor(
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
      panelClass: 'dialog-centered'
    });

    // Used nesting subscription for handling next action after error request
    dialogRef.componentInstance.onSaveClick.subscribe(
      ({note, processingUserIds}) => {
        this.infoUnits.forEach((infoUnit) => {
          this.infoUnitService.save({id: infoUnit.id, note, processingUserIds}).subscribe(
            () => {
              dialogRef.componentInstance.onSaveClick.unsubscribe();
              return dialogRef.close();
            },
            error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
          );
        });
      },
    );
  }
}

