import {Pipe, PipeTransform} from '@angular/core';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {PartnerService} from '@app/core/services/partner.service';


@Pipe({
  name: 'partnerName',
})

export class PartnerNamePipe implements PipeTransform {

  constructor(
    private partnerService: PartnerService
  ) {
  }

  transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.partnerService.partners$.pipe(
      map(partners => {
        const partner = partners && partners.find(item => item.id === id);
        return partner ? partner.company : null;
      })
    );
  }
}
