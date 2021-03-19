import { Injectable } from '@angular/core';
import { zip } from 'rxjs';
import { ApiService } from '@app/core/services/api.service';

@Injectable({
  providedIn: 'root',
})
export class PaymentsService {
  constructor(private apiService: ApiService) {}

  getTransactions(paymentIds) {
    const transactions = [...paymentIds].map((paymentId) =>
      this.apiService.getTransactions(paymentId),
    );
    return zip(...transactions);
  }
}
