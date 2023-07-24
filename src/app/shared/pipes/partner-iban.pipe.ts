import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { PartnerService } from '@app/shared/services/local';

@Pipe({
  name: 'partnerIban',
})
export class PartnerIbanPipe implements PipeTransform {
  constructor(private partnerService: PartnerService) {}

  transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.partnerService.partners$.pipe(
      map((partners) => {
        const partner = partners && partners.find((item) => item.id === id);
        if (!partner) {
          return null;
        }
        const { bankConnections = [] } = partner;
        const preferredBank = bankConnections.find((item) => item.preferred);
        return preferredBank ? preferredBank.iban : null;
      }),
    );
  }
}
