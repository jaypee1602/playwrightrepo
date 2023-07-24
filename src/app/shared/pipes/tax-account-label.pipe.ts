import { Pipe, PipeTransform } from '@angular/core';
import { TAX_ACCOUNT_GROUP_ID_TO_LABEL } from '@app/shared/constants';

@Pipe({
  name: 'taxAccountLabel',
})
export class TaxAccountLabelPipe implements PipeTransform {
  transform(taxAccountNumber: number): string {
    return taxAccountNumber ? TAX_ACCOUNT_GROUP_ID_TO_LABEL[taxAccountNumber] : '';
  }
}
