import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { BankGraphqlService } from '@app/shared/services/graphql/bank.graphql.service';
import { BankConnectionType } from '@app/shared/grapql/graphql-types';
import { MatDialogRef } from '@angular/material/dialog';
import { BankApiService } from '@app/shared/services/api';
import { take } from 'rxjs/operators';
import { FinApiService, NotificationService } from '@app/shared/services/local';
import { BankFacadeService } from '@app/shared/services/facade';
import { tap } from 'rxjs';

export enum ModalSteps {
  CHOOSE,
  NOTIFICATION,
  PROGRESS,
}
export enum BankOptions {
  NEW = 1,
  OLD,
}

@UntilDestroy()
@Component({
  templateUrl: './bank-import-modal.component.html',
  styleUrls: ['./bank-import-modal.component.scss'],
})
export class BankImportModalComponent implements OnInit {
  readonly messageTypes = MessageTypes;

  readonly modalSteps = ModalSteps;

  currentStep = ModalSteps.NOTIFICATION;

  bankConnections: BankConnectionType[] = [];

  bankOptions = BankOptions;

  selectedBankOption = this.bankOptions.NEW;

  selectedBankConnection: BankConnectionType;

  constructor(
    private bankService: BankApiService,
    private finApiService: FinApiService,
    private bankGraphqlService: BankGraphqlService,
    public dialogRef: MatDialogRef<BankImportModalComponent>,
    private bankApiService: BankApiService,
    private bankFacadeService: BankFacadeService,
    private notificationService: NotificationService,
  ) {}

  public ngOnInit(): void {
    this.getBankConnections();
  }

  private getBankConnections() {
    this.bankGraphqlService
      .getBankConnections()
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((res) => {
        this.bankConnections = res.data.bankConnections;
      });
  }

  continue() {
    if (this.currentStep === ModalSteps.CHOOSE) {
      // import new Bank
      if (this.selectedBankOption === BankOptions.NEW) {
        this.importNewBank();
        this.currentStep += 1;
      }
    } else {
      // import accounts for existing Bank
      this.bankApiService
        .refreshBankConnections(+this.selectedBankConnection)
        .pipe(tap(() => this.bankFacadeService.RefreshBankConnectionSuccess()))
        .subscribe(({ webFormUri }) => {
          if (webFormUri) {
            this.finApiService.redirectToWebForm(webFormUri, true);
          } else {
            this.notificationService.open('views.notifications.bankAccountsUpdated');
            this.dialogRef.close();
          }
        });
    }

    this.currentStep += 1;
  }

  importNewBank() {
    this.bankService
      .importBank()
      .pipe(take(1))
      .subscribe((webFormUri) => {
        this.finApiService.redirectToWebForm(webFormUri, true);
      });
  }
}
