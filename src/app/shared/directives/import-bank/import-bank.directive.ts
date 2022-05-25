import { Directive, HostListener } from '@angular/core';
import { BankService } from '@app/core/services/bank.service';
import { environment } from 'src/environments/environment';

@Directive({
  selector: '[importBank]',
  exportAs: 'importBank',
})
export class ImportBankDirective {
  public isBankImporting: boolean;

  @HostListener('click') onClick() {
    this.isBankImporting = true;
    this.bankService.importBank(environment.api().callbackUrlBasePath).subscribe(
      (webFormUri) => {
        window.open(webFormUri);
        this.isBankImporting = false;
      },
      () => {
        this.isBankImporting = false;
      },
    );
  }

  constructor(private bankService: BankService) {}
}
