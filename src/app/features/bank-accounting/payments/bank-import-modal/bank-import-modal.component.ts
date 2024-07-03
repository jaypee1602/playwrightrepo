import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';

export enum ModalSteps {
  CHOOSE,
  NOTIFICATION,
  PROGRESS,
}
@UntilDestroy()
@Component({
  templateUrl: './bank-import-modal.component.html',
  styleUrls: ['./bank-import-modal.component.scss'],
})
export class BankImportModalComponent {
  currentStep = ModalSteps.CHOOSE;

  protected readonly modalSteps = ModalSteps;

  continue() {
    this.currentStep += 1;
  }

  protected readonly MessageTypes = MessageTypes;
}
