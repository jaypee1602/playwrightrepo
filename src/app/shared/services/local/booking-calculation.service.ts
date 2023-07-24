import { Injectable } from '@angular/core';
import currency from 'currency.js';

@Injectable({
  providedIn: 'root',
})
export class BookingCalculationService {
  calculateUst(amount, taxRate = 0): number {
    return currency(amount * taxRate).value;
  }

  calculateUstForBetrag(netto: number, betrag: number): number {
    return currency(betrag - netto).value;
  }
}
