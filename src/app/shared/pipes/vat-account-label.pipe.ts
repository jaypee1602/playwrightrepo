import { Pipe, PipeTransform } from '@angular/core';
import { TAX_TYPES } from '@app/shared/constants';

@Pipe({
  name: 'vatAccountLabel',
})
export class VatAccountLabelPipe implements PipeTransform {
  transform(vatAccountNumber: string): string {
    const tax = TAX_TYPES.find((item) => item.id === vatAccountNumber)?.label;
    return tax || '';
  }
}
