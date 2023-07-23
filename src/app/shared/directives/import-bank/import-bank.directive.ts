import { Directive, HostListener, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StoreService } from '@app/shared/services/local';
import { NotificationService } from '@app/shared/services/local/notification.service';
import { BankService } from '@app/features/settings/payments/services/bank/bank.service';
import { FinApiService } from '@app/shared/services/local/fin-api.service';
import { take } from 'rxjs/operators';

@Directive({
  selector: '[importBank]',
  exportAs: 'importBank',
})
export class ImportBankDirective implements OnInit, OnDestroy {
  @Input() importedBanksAmount = 0;

  public isBankImporting: boolean;

  @HostListener('click') onClick() {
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

  public ngOnInit(): void {
    this.onBankImport();
  }

  private onBankImport(): void {
    const isBankImported = this.route.snapshot.queryParams?.bankImport;
    if (isBankImported === 'fail') {
      this.notificationService.open('Something is wrong, bank is not imported', 'Fail', 'snackbar-fail');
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
    private bankService: BankService,
    private route: ActivatedRoute,
    private router: Router,
    private notificationService: NotificationService,
    private finApiService: FinApiService,
    private storeService: StoreService,
  ) {}

  ngOnDestroy(): void {
    this.notificationService.closeBankRequestNotification();
  }
}
