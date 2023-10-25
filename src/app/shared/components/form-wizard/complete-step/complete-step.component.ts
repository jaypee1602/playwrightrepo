import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UploadDialogComponent } from '@app/shared/components/file-upload/upload-dialog/upload-dialog.component';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { routesList } from '@app/shared/constants';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-complete-step',
  templateUrl: './complete-step.component.html',
  styleUrls: ['./complete-step.component.scss'],
})
export class CompleteStepComponent {
  public readonly messageTypes = MessageTypes;

  public readonly routesList = routesList;

  public select = null;

  constructor(
    public formWizardService: FormWizardService,
    private dialogService: MatDialog,
    private router: Router,
  ) {}

  public startWizardFromScratch(): void {
    this.formWizardService.closeWizardComponent();
    this.formWizardService.openWizardComponent();
  }

  public openDocumentUploadForm(): void {
    this.formWizardService.closeWizardComponent();
    this.dialogService.open(UploadDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });
  }

  public onBankImport(): void {
    this.formWizardService.closeWizardComponent();
  }

  public goToUserRightsPage(): void {
    this.formWizardService.closeWizardComponent();
    this.router.navigate(['/', this.routesList.settings, this.routesList.permissions]);
  }
}
