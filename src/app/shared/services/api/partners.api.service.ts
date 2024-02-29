import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { Observable } from 'rxjs';
import { Partner } from '@app/shared/models';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PartnersApiService {
  constructor(
    private http: HttpClient,
    private storeService: LocalStoreService,
  ) {}

  getPartners(): Observable<Partner[]> {
    return this.http
      .get(environment.api().partnersApi)
      .pipe(map((data: { partners: Partner[] }) => data.partners));
  }

  upsertPartner(partner: Partial<Partner>): Observable<Partner> {
    return partner.id ? this.updatePartner(partner) : this.createPartner(partner);
  }

  createPartner(partner: Partial<Partner>): Observable<Partner> {
    return this.http
      .post(environment.api().partnersApi, partner)
      .pipe(map((data: { partner: Partner }) => data.partner));
  }

  updatePartner(partner: Partial<Partner>): Observable<Partner> {
    return this.http
      .put(`${environment.api().partnersApi}/${partner.id}`, partner)
      .pipe(map((data: { partner: Partner }) => data.partner));
  }

  deletePartner(partnerId: number): Observable<Partial<Partner>> {
    return this.http.delete(`${environment.api().partnersApi}/${partnerId}`);
  }
}
