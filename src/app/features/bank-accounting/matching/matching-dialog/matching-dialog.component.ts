import { Component, Output, EventEmitter } from '@angular/core';
import { MatchingDifferenceAction } from '@app/constants';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './matching-dialog.component.html',
})
export class MatchingDialogComponent {
  @Output() saveDifferenceAction = new EventEmitter<string>();

  selectedAction: string;

  differenceActions = [
    {
      id: MatchingDifferenceAction.INVOICE_CORRECTION,
      label: 'Rechnungskorrektur',
    },
    {
      id: MatchingDifferenceAction.PARTIAL_PAYMENT,
      label: 'Teilzahlung',
    },
    {
      id: MatchingDifferenceAction.SKONTO,
      label: 'Skonto',
    },
    {
      id: MatchingDifferenceAction.DEFECTIVE_PERFORMANCE,
      label: 'Schlechtleistung',
    },
  ];

  selectAction(action: MatchingDifferenceAction): void {
    this.selectedAction = action;
  }

  onSave(): void {
    this.saveDifferenceAction.emit(this.selectedAction);
  }
}
