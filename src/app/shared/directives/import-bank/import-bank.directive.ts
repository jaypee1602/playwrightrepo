import { Directive, HostListener, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStoreService } from '@app/shared/services/local';
import { NotificationService } from '@app/shared/services/local/notification.service';
import { BankApiService } from '@app/shared/services/api';
import { FinApiService } from '@app/shared/services/local/fin-api.service';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { BankImportModalComponent } from '@app/features/bank-accounting/payments/bank-import-modal/bank-import-modal.component';
import { take } from 'rxjs/operators';

@Directive({
  selector: '[importBank]',
  exportAs: 'importBank',
})
export class ImportBankDirective implements OnInit, OnDestroy {
  @Input() importedBanksAmount = 0;

  @Input() openModal: boolean;

  public isBankImporting: boolean;

  @HostListener('click') onClick() {
    if (this.openModal) {
      this.dialog.open(BankImportModalComponent, {
        width: '448px',
        height: 'auto',
        autoFocus: false,
      });
    } else {
      this.isBankImporting = true;
      this.bankService
        .importBank()
        .pipe(take(1))
        .subscribe(
          (webFormUri) => {
            this.finApiService.redirectToWebForm(webFormUri, true);
            this.isBankImporting = false;
          },
          () => {
            this.isBankImporting = false;
          },
        );
    }
  }

  public ngOnInit(): void {
    this.onBankImport();
  }

  private onBankImport(): void {
    const isBankImported = this.route.snapshot.queryParams?.bankImport;
    if (isBankImported === 'fail') {
      this.notificationService.open(
        this.translateService.instant('views.importBank.notification.error'),
        this.translateService.instant('notifications.fail'),
        'snackbar-fail',
      );
      this.clearRouteParams();
    } else if (isBankImported === 'success') {
      this.storeService.persist('banksImporting', this.importedBanksAmount);
      this.notificationService.openRequestNotification();
      this.clearRouteParams();
    }
  }

  private clearRouteParams(): void {
    setTimeout(() => {
      this.router.navigate([this.router.url.split('?')[0]]);
    });
  }

  constructor(
    private bankService: BankApiService,
    private route: ActivatedRoute,
    private router: Router,
    private notificationService: NotificationService,
    private finApiService: FinApiService,
    private storeService: LocalStoreService,
    private translateService: TranslateService,
    private dialog: MatDialog,
  ) {}

  ngOnDestroy(): void {
    this.notificationService.closeBankRequestNotification();
  }
}
