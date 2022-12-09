import { Directive, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from '@app/core/services/notification.service';
import { BankService } from '@app/features/settings/payments/services/bank/bank.service';
import { FinApiService } from '@app/shared/services/fin-api/fin-api.service';
import { take } from 'rxjs/operators';

@Directive({
  selector: '[importBank]',
  exportAs: 'importBank',
})
export class ImportBankDirective implements OnInit {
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
      this.notificationService.open('Bank Imported successfully', 'Success', 'snackbar-success');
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
  ) {}
}
