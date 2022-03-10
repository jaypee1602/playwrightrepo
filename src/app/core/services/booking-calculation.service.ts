import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BookingCalculationService {
  calculateUst(amount, taxRate = 0): number {
    return +(amount * taxRate).toFixed(2);
  }
}
