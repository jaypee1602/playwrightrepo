import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CURRENCY_LIST } from '@app/shared/constants';
import { NodeTypeIds } from '@app/shared/models';

@Component({
  selector: 'do-cash-book-fields',
  templateUrl: './cash-book-fields.component.html',
  styleUrls: ['./cash-book-fields.component.scss'],
})
export class CashBookFieldsComponent {
  currencyList = CURRENCY_LIST;

  nodeTypeIds = NodeTypeIds;

  @Input() isHorizontalFields: boolean;

  @Input() isEditMode: boolean;

  @Input() formGroup: FormGroup;
}
