import { Injectable } from '@angular/core';
import { Observable, zip } from 'rxjs';
import { ApiService } from '@app/core/services/api.service';
import { Paging, Transaction } from '../models';

@Injectable({
  providedIn: 'root',
})
export class PaymentsService {
  constructor(private apiService: ApiService) {}

  getTransactions(paymentIds): Observable<{ transactions: Transaction[]; pageable: Paging }[]> {
    const transactions = [...paymentIds].map((paymentId) => this.apiService.getTransactions(paymentId));
    return zip(...transactions);
  }
}
